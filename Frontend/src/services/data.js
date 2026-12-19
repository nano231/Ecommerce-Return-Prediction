
import Papa from "papaparse";

console.log("بدأ تحميل ملف الداتا");

export function loadDataset(onComplete, onError) {
  const customers = new Set();
  const products = new Set();

  const customerPurchases = new Map();
  const categoryCounts = new Map();
  const productCounts = new Map();
  const monthlyPurchases = new Map();

  // Orders & Returns
  const deliveryStatusCounts = new Map();
  let returnedRecords = 0;
  let validReturnStatusCount = 0;
  let totalShippingDays = 0;
  let validShippingCount = 0;

  let totalRating = 0;
  let ratingCount = 0;
  let records = 0;
  let totalPurchaseValue = 0;
  let validPriceCount = 0;

  Papa.parse("/amazon_ecommerce_1M.csv", {
    download: true,
    header: true,
    skipEmptyLines: true,
    chunkSize: 1024 * 1024,

    chunk: (results) => {
      results.data.forEach((row) => {
        const userId = String(row.user_id || "").trim();
        const productId = String(row.product_id || "").trim();
        const category = String(row.category || "Unknown").trim();

        if (userId) {
          customers.add(userId);

          customerPurchases.set(
            userId,
            (customerPurchases.get(userId) || 0) + 1
          );
        }

        if (productId) products.add(productId);

        records++;

        // Average Rating
        const rating = Number(row.rating);

        if (
          row.rating !== "" &&
          row.rating != null &&
          Number.isFinite(rating)
        ) {
          totalRating += rating;
          ratingCount++;
        }

        // Purchases by Category
        categoryCounts.set(
          category,
          (categoryCounts.get(category) || 0) + 1
        );

        // Top Selling Products
        if (productId) {
          if (!productCounts.has(productId)) {
            productCounts.set(productId, {
              productId,
              brand: row.brand || "Unknown",
              category,
              purchases: 0,
            });
          }

          productCounts.get(productId).purchases++;
        }

        // Purchases Over Time
        const date = new Date(row.purchase_date);

        if (row.purchase_date && !Number.isNaN(date.getTime())) {
          const month = date.toISOString().slice(0, 7);

          monthlyPurchases.set(
            month,
            (monthlyPurchases.get(month) || 0) + 1
          );
        }

        // Recorded Purchase Value
        const price = Number(row.final_price);

        if (
          row.final_price !== "" &&
          row.final_price != null &&
          Number.isFinite(price)
        ) {
          totalPurchaseValue += price;
          validPriceCount++;
        }

        // Returned Records
        const returnStatus = String(row.is_returned || "")
          .trim()
          .toLowerCase();

        if (["true", "1", "yes", "returned"].includes(returnStatus)) {
          returnedRecords++;
          validReturnStatusCount++;
        } else if (
          ["false", "0", "no", "not returned"].includes(returnStatus)
        ) {
          validReturnStatusCount++;
        }

        // Delivery Status
        const deliveryStatus = String(
          row.delivery_status || ""
        ).trim();

        if (deliveryStatus) {
          deliveryStatusCounts.set(
            deliveryStatus,
            (deliveryStatusCounts.get(deliveryStatus) || 0) + 1
          );
        }

        // Shipping Time
        const shippingDays = Number(row.shipping_time_days);

        if (
          row.shipping_time_days !== "" &&
          row.shipping_time_days != null &&
          Number.isFinite(shippingDays) &&
          shippingDays >= 0
        ) {
          totalShippingDays += shippingDays;
          validShippingCount++;
        }
      });
    },

    complete: () => {
      // Category Distribution
      const totalCategoryPurchases = Array.from(
        categoryCounts.values()
      ).reduce((sum, count) => sum + count, 0);

      const categories = Array.from(
        categoryCounts,
        ([name, purchases]) => ({
          name,
          purchases,
          percentage:
            totalCategoryPurchases > 0
              ? (purchases / totalCategoryPurchases) * 100
              : 0,
        })
      ).sort((a, b) => b.purchases - a.purchases);

      // Top 5 Selling Products
      const topProducts = Array.from(productCounts.values())
        .sort((a, b) => b.purchases - a.purchases)
        .slice(0, 5);

      // Monthly Purchase Data
      const monthlyData = Array.from(
        monthlyPurchases,
        ([month, purchases]) => ({
          month,
          purchases,
        })
      ).sort((a, b) => a.month.localeCompare(b.month));

      // Top 10 Customers
      const topCustomers = Array.from(
        customerPurchases,
        ([customerId, purchases]) => ({
          customerId,
          purchases,
        })
      )
        .sort((a, b) => b.purchases - a.purchases)
        .slice(0, 10);

      // Delivery Status Data
      const deliveryStatuses = Array.from(
        deliveryStatusCounts,
        ([status, count]) => ({
          status,
          count,
        })
      ).sort((a, b) => b.count - a.count);

      // Return Rate
      const returnRate =
        validReturnStatusCount > 0
          ? (returnedRecords / validReturnStatusCount) * 100
          : 0;

      // Average Shipping Time
      const averageShippingDays =
        validShippingCount > 0
          ? totalShippingDays / validShippingCount
          : 0;

      const ordersAnalytics = {
        returnedRecords,
        validReturnStatusCount,
        returnRate,
        deliveryStatuses,
        averageShippingDays,
        validShippingCount,
      };

      console.log("Dataset and dashboard analytics loaded!");
      console.log("Category distribution:", categories);
      console.log("Top customers:", topCustomers);
      console.log("Orders analytics:", ordersAnalytics);

      onComplete({
        customers: customers.size,
        products: products.size,
        records,

        rating: ratingCount
          ? (totalRating / ratingCount).toFixed(2)
          : "0.00",

        charts: {
          categories,
          topProducts,
          monthlyData,
          topCustomers,
          totalPurchaseValue,
          validPriceCount,
          ordersAnalytics,
        },
      });
    },

    error: (error) => {
      console.error("Dataset error:", error);
      onError(error);
    },
  });
}

export function getCustomerProducts(customerId, onComplete, onError) {
  const targetId = customerId.trim();
  const products = new Map();

  Papa.parse("/amazon_ecommerce_1M.csv", {
    download: true,
    header: true,
    skipEmptyLines: true,
    chunkSize: 1024 * 1024,

    chunk: (results) => {
      results.data.forEach((row) => {
        if (
          String(row.user_id || "").trim() === targetId &&
          row.product_id
        ) {
          const productId = row.product_id.trim();

          if (!products.has(productId)) {
            products.set(productId, {
              product_id: productId,
              category: row.category || "N/A",
              subcategory: row.subcategory || "N/A",
              brand: row.brand || "N/A",
              price: row.price || "N/A",
              final_price: row.final_price || "N/A",
              rating: row.rating || "N/A",
              review_count: row.review_count || "N/A",
              purchaseCount: 0,
            });
          }

          products.get(productId).purchaseCount++;
        }
      });
    },

    complete: () => {
      const customerProducts = Array.from(products.values())
        .sort((a, b) => b.purchaseCount - a.purchaseCount);

      onComplete(customerProducts);
    },

    error: (error) => {
      console.error("Customer search error:", error);
      onError(error);
    },
  });
}

export function getCustomerPurchases(customerId, onComplete, onError) {
  const targetId = customerId.trim();
  const purchases = [];

  Papa.parse("/amazon_ecommerce_1M.csv", {
    download: true,
    header: true,
    skipEmptyLines: true,
    chunkSize: 1024 * 1024,

    chunk: (results) => {
      results.data.forEach((row) => {
        if (
          String(row.user_id || "").trim() === targetId &&
          row.product_id
        ) {
          purchases.push({
            product_id: String(row.product_id).trim(),
            purchase_date: row.purchase_date || "",

            category: row.category || "",
            subcategory: row.subcategory || "",
            brand: row.brand || "",
            location: row.location || "",
            device: row.device || "",
            paymentMethod: row.payment_method || "",

            price: row.price,
            discount: row.discount,
            finalPrice: row.final_price,
            rating: row.rating,
            reviewCount: row.review_count,
            stock: row.stock,
            sellerRating: row.seller_rating,
            shippingTimeDays: row.shipping_time_days,
          });
        }
      });
    },

    complete: () => {
      onComplete(purchases);
    },

    error: (error) => {
      console.error("Customer purchases error:", error);
      onError(error);
    },
  });
}
