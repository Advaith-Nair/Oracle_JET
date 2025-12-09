package com.advaith.supplier;

import jakarta.ws.rs.ApplicationPath;
import jakarta.ws.rs.core.Application;

@ApplicationPath("/") // <--- This tells the server: "My API starts here"
public class RestApplication extends Application {
}