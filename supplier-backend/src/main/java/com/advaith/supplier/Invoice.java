package com.advaith.supplier;

import java.io.Serializable;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Column;

@Entity // <--- Creates a SQL Table called 'INVOICE'
@Table(name = "INVOICES")
public class Invoice implements Serializable {

    @Id // <--- This is the Primary Key
    @Column(name = "ID")
    private String id;

    @Column(name = "VENDOR")
    private String vendor;

    @Column(name = "AMOUNT")
    private double amount;

    @Column(name = "STATUS")
    private String status;

    public Invoice() {
    }

    public Invoice(String id, String vendor, double amount, String status) {
        this.id = id;
        this.vendor = vendor;
        this.amount = amount;
        this.status = status;
    }

    // Getters and Setters (Keep these exactly the same)
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    
    public String getVendor() { return vendor; }
    public void setVendor(String vendor) { this.vendor = vendor; }
    
    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }
    
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}