package com.example.friend.config;
import com.example.friend.filter.JwtAuthFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
@EnableWebSecurity
public class SecurityConfig {
    private final JwtAuthFilter jwtAuthFilter;

    public SecurityConfig(JwtAuthFilter jwtAuthFilter) {
        this.jwtAuthFilter = jwtAuthFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable())
                .cors(cors -> cors.configurationSource(corsConfigurationSource())) // 统一CORS配置
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        // 放行预检请求
                        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                        // 放行三个接口的所有GET请求（查询类接口，如根据ID查询、按诗人ID查询）
                        .requestMatchers(HttpMethod.GET, "/life/**", "/poem/**", "/poet/**").permitAll()
                        // 放行查询所有接口（getAll），支持GET/POST（因Controller未限定方法）
                        .requestMatchers("/life/**", "/poem/**", "/poet/**").permitAll()
                        // 保留原有公开路径
                        .requestMatchers("/user/login", "/user/signup").permitAll()
                        .requestMatchers("/login", "/uploads/**").permitAll()
                        .requestMatchers("/category/getAllCategory", "/category/getCategoryPage").permitAll()
                        .requestMatchers("/kuangwuMap/getAllKuangwuMap", "/kuangwuMap/getKuangwuMapPage").permitAll()
                        .requestMatchers("/mineral/**").permitAll()
                        .requestMatchers("/lunbo/getAll").permitAll()
                        .requestMatchers("/bookCat", "/bookMin", "/map", "/baseInfo").permitAll()
                        .requestMatchers("/", "/index.html", "/static/**", "/assets/**", "/favicon.ico").permitAll()
                        // 分页查询接口（list）和其他请求需认证
                        .anyRequest().authenticated()
                )
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowCredentials(true);
        config.addAllowedOriginPattern("*"); // 允许所有来源
        config.addAllowedHeader("*"); // 允许所有请求头
        config.addAllowedMethod("*"); // 允许所有HTTP方法
        config.setMaxAge(3600L); // 预检请求缓存时间

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}