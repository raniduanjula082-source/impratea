package com.esellingtea.config;

import com.esellingtea.model.Product;
import com.esellingtea.model.Role;
import com.esellingtea.model.User;
import com.esellingtea.repository.ProductRepository;
import com.esellingtea.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Seed default Admin User
        if (!userRepository.existsByEmail("admin@impratea.com")) {
            System.out.println("Seeding default ADMIN user...");
            User admin = User.builder()
                    .name("Admin")
                    .email("admin@impratea.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ADMIN)
                    .build();
            userRepository.save(admin);
        }

        // Only seed data if the database is currently empty
        if (productRepository.count() == 0) {
            System.out.println("No products found in MongoDB. Seeding expanded initial product data...");

            List<Product> products = Arrays.asList(
                    // Green Teas
                    Product.builder().name("Zen Green Tea").description("Lemongrass & spearmint. A refreshing blend.").price(5.99).imageUrl("https://images.unsplash.com/photo-1627492275512-421714bca117?w=500").category("green").stock(50).build(),
                    Product.builder().name("China Green Tips").description("Crisp, clean traditional spring-harvested green tea.").price(6.49).imageUrl("https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=500").category("green").stock(40).build(),
                    Product.builder().name("Matcha Mate Grapefruit").description("Earthy green tea blended with yerba mate and bright grapefruit.").price(7.99).imageUrl("https://images.unsplash.com/photo-1582793988951-9aed550cbe10?w=500").category("green").stock(25).build(),

                    // Black Teas
                    Product.builder().name("Awake English Breakfast").description("Bold and malty black tea to kickstart your day.").price(6.49).imageUrl("https://images.unsplash.com/photo-1563725515320-eb41295dbcb6?w=500").category("black").stock(30).build(),
                    Product.builder().name("Chai Classic").description("Black tea heavily spiced with cinnamon, cardamom, and ginger.").price(6.99).imageUrl("https://images.unsplash.com/photo-1549888834-3ec93abae044?w=500").category("black").stock(40).build(),
                    Product.builder().name("Earl Grey").description("Aromatic black tea boldly blended with bergamot essence.").price(5.99).imageUrl("https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500").category("black").stock(50).build(),

                    // Herbal Teas
                    Product.builder().name("Passion Herbal").description("Hibiscus, orange peel, and rose hips. Completely caffeine-free.").price(5.99).imageUrl("https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=500").category("herbal").stock(100).build(),
                    Product.builder().name("Sweet Wild Orange").description("A tangy, juicy herbal infusion of orange peel and lemongrass.").price(5.49).imageUrl("https://images.unsplash.com/photo-1522012111753-48b0a9db5d4a?w=500").category("herbal").stock(80).build(),
                    Product.builder().name("Refresh Mint").description("An exhilarating blend of spearmint, peppermint, and a hint of tarragon.").price(6.99).imageUrl("https://images.unsplash.com/photo-1556910115-fcf44fbf8d13?w=500").category("herbal").stock(60).build(),
                    Product.builder().name("Calm Chamomile").description("A soothing herbal blend of chamomile blossoms, rose petals, and soothing herbs.").price(5.99).imageUrl("https://images.unsplash.com/photo-1571167448203-d232bedb0244?w=500").category("herbal").stock(45).build()
            );

            productRepository.saveAll(products);
            System.out.println("Data seeding complete with 10 premium tea blends!");
        } else {
            System.out.println("Database already infused with tea blends! Skipping seed.");
        }
    }
}
