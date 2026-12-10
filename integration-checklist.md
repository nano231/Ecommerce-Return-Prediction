
# Integration Checklist

Project: Hybrid E-commerce Product Recommendation System

## 1. Frontend – React
- [ ] Recommendation page created.
- [ ] Product cards display the required product information.
- [ ] Frontend can send a request to the C# backend.
- [ ] Frontend can receive and display recommendation results.
- [ ] Loading and error messages are handled.

## 2. Backend – ASP.NET Core
- [ ] Backend project builds successfully.
- [ ] MySQL connection works.
- [ ] Product model and database table are ready.
- [ ] User model is ready, if supported by the dataset.
- [ ] Interaction model is ready, if supported by the dataset.
- [ ] Recommendation endpoint is created.
- [ ] Backend can send HTTP requests to FastAPI.
- [ ] Backend can process the FastAPI response.
- [ ] CORS is configured for the frontend.

## 3. Machine Learning – Python / FastAPI
- [ ] Dataset is prepared.
- [ ] Recommendation model is implemented.
- [ ] Popularity baseline is available.
- [ ] Content-based recommendation works.
- [ ] Collaborative filtering feasibility is checked.
- [ ] Model can generate top-N recommendations.
- [ ] FastAPI application starts successfully.
- [ ] Recommendation endpoint works independently.
- [ ] Request and response JSON formats are documented.

## 4. Database – MySQL
- [ ] Database is created.
- [ ] Required tables are created.
- [ ] Product IDs are consistent across services.
- [ ] User IDs are consistent across services, if available.
- [ ] Sample records are inserted.
- [ ] Backend can retrieve product information.

## 5. Integration
- [ ] React communicates with the C# backend.
- [ ] C# backend communicates with FastAPI.
- [ ] FastAPI returns valid recommendation results.
- [ ] Backend retrieves corresponding product details.
- [ ] React displays the final recommendations.
- [ ] Invalid user IDs are handled.
- [ ] Empty recommendations are handled.
- [ ] Service connection failures are handled.

## 6. Final Testing
- [ ] Complete recommendation workflow tested.
- [ ] No duplicate recommendations.
- [ ] Recommendations exclude previously purchased products, if required and supported.
- [ ] API response format verified.
- [ ] Docker configuration tested.
- [ ] Project setup instructions documented.
