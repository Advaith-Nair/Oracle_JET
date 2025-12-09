package com.advaith.supplier;

import java.io.IOException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerResponseContext;
import jakarta.ws.rs.container.ContainerResponseFilter;
import jakarta.ws.rs.ext.Provider;

@Provider // <--- This tells Helidon to turn this filter ON automatically
public class CorsFilter implements ContainerResponseFilter {

    @Override
    public void filter(ContainerRequestContext requestContext, ContainerResponseContext responseContext) throws IOException {
        // Allow anyone (e.g., your Oracle JET app on localhost:8000) to talk to us
        responseContext.getHeaders().add("Access-Control-Allow-Origin", "*");
        
        // Allow these HTTP methods
        responseContext.getHeaders().add("Access-Control-Allow-Methods", "GET, POST, DELETE, PUT, OPTIONS");
        
        // Allow these headers (ContentType is needed for JSON)
        responseContext.getHeaders().add("Access-Control-Allow-Headers", "Content-Type, Authorization");
    }
}