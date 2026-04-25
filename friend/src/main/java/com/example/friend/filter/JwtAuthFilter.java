package com.example.friend.filter;

import com.example.friend.util.JwtUtil;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.MalformedJwtException;
import io.jsonwebtoken.security.SignatureException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.util.AntPathMatcher;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {

    private static final AntPathMatcher pathMatcher = new AntPathMatcher();

    private final JwtUtil jwtUtil;

    // 白名单路径（使用明确的 Ant 风格）
    private static final String[] WHITELIST = {
            "/",
            "/user/login",
            "/login",
            "/bookCat",
            "/bookMin",
            "/map",
            "/baseInfo",
            "/user/signup",
            "/uploads/**",
            "/index.html",
            "/static/**",
            "/assets/**",
            "/favicon.ico",
            "/uploads/**",
            "./uploads/**",
            "../uploads/**",
            "/category/getAllCategory",
            "/category/getCategoryPage",
            "/kuangwuMap/getAllKuangwuMap",
            "/kuangwuMap/getKuangwuMapPage",
            "/mineral/getMineralByCategoryId",
            "/mineral/getMineralPage",
            "/mineral/getSectorGraphByName",
            "/mineral/getAllMineral",
            "/poet/**",
            "/poem/**",
            "/life/**",

    };


    public JwtAuthFilter(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException {

        String path = request.getRequestURI();

        // 检查是否是白名单路径
        if (isWhitelisted(path)) {
            filterChain.doFilter(request, response);
            return;
        }

        final String authHeader = request.getHeader("Authorization");
        String jwt = null;
        String username = null;

        try {
            // 检查Authorization头是否存在且格式正确
            if (authHeader == null || !authHeader.startsWith("Bearer ")) {
                throw new IllegalArgumentException("未提供有效的访问令牌");
            }

            jwt = authHeader.substring(7);
            Claims claims = jwtUtil.parseToken(jwt);  // 使用新方法获取claims

            // 提取所有信息并存入请求属性
            request.setAttribute("userId", claims.get("id", Integer.class));
            request.setAttribute("username", claims.getSubject()); // subject是用户名
            request.setAttribute("userGroup", claims.get("group", String.class));

            if (claims.getSubject() != null  && SecurityContextHolder.getContext().getAuthentication() == null) {
                UsernamePasswordAuthenticationToken authentication =
                        new UsernamePasswordAuthenticationToken(username, null, null);
                SecurityContextHolder.getContext().setAuthentication(authentication);
            }

            filterChain.doFilter(request, response);

        } catch (ExpiredJwtException e) {
            sendErrorResponse(response, "令牌已过期");
        } catch (IllegalArgumentException e) {
            sendErrorResponse(response, "未提供有效的访问令牌");
        } catch (MalformedJwtException | SignatureException e) {
            sendErrorResponse(response, "无效的访问令牌");
        } catch (Exception e) {
            sendErrorResponse(response, "认证失败");
        }
    }

    private void sendErrorResponse(HttpServletResponse response, String message) throws IOException {
        response.setContentType("application/json;charset=UTF-8");
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        response.getWriter().write(String.format("{\"code\":401, \"msg\":\"%s\"}", message));
    }


    // 使用 AntPathMatcher 进行路径匹配
    private boolean isWhitelisted(String path) {
        for (String pattern : WHITELIST) {
            if (pathMatcher.match(pattern, path)) {
                return true;
            }
        }
        return false;
    }
}