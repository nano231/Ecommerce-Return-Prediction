using EcommerceBackend.Models;
using Microsoft.EntityFrameworkCore;

namespace EcommerceBackend.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<Purchase> Purchases { get; set; }
        public DbSet<Product> Products { get; set; }
        public DbSet<Seller> Sellers { get; set; }
        public DbSet<User> Users { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<User>()
                .Property(u => u.UserId)
                .HasMaxLength(255)
                .UseCollation("utf8mb4_0900_ai_ci");

            modelBuilder.Entity<Purchase>()
                .Property(p => p.UserId)
                .HasMaxLength(255)
                .UseCollation("utf8mb4_0900_ai_ci");
        }
    }
}