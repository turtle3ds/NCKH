package vn.edu.husc.researchhub.announcement.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable()) // tắt CSRF cho API
                .authorizeHttpRequests(auth -> auth
                        // Cho phép GET tới announcements không cần login
                        .requestMatchers(HttpMethod.GET, "/api/announcements/**").permitAll()
                        // các request khác phải login
                        .anyRequest().authenticated()
                );

        return http.build();
    }
}
