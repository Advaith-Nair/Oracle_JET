package com.advaith.supplier;

import java.util.List;
import java.util.UUID;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.DELETE;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.PUT; // <--- Added this import
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

@Path("/invoices")
@ApplicationScoped
public class InvoiceResource {

    @PersistenceContext(unitName = "InvoiceUnit")
    private EntityManager em;

    // --- 1. READ (GET) ---
    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public List<Invoice> getAllInvoices() {
        return em.createQuery("SELECT i FROM Invoice i", Invoice.class).getResultList();
    }

    // --- 2. CREATE (POST) ---
    @POST
    @Transactional
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response addInvoice(Invoice newInvoice) {
        
        if (newInvoice.getId() == null || newInvoice.getId().isEmpty()) {
            newInvoice.setId(UUID.randomUUID().toString().substring(0, 8));
        }
        
        System.out.println("Saving to Database: " + newInvoice.getVendor());
        em.persist(newInvoice);
        
        return Response.status(Response.Status.CREATED).entity(newInvoice).build();
    }

    // --- 3. DELETE (DELETE /{id}) ---
    @DELETE
    @Path("/{id}")
    @Transactional
    public Response deleteInvoice(@PathParam("id") String id) {
        System.out.println("Deleting from Database ID: " + id);
        
        Invoice invoice = em.find(Invoice.class, id);
        
        if (invoice != null) {
            em.remove(invoice);
            return Response.noContent().build();
        } else {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
    }

    // --- 4. UPDATE (PUT /{id}) ---
    @PUT
    @Path("/{id}")
    @Transactional
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response updateInvoice(@PathParam("id") String id, Invoice updatedInfo) {
        System.out.println("Updating ID: " + id);

        Invoice currentInvoice = em.find(Invoice.class, id);

        if (currentInvoice == null) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }

        // Update fields
        currentInvoice.setVendor(updatedInfo.getVendor());
        currentInvoice.setAmount(updatedInfo.getAmount());
        currentInvoice.setStatus(updatedInfo.getStatus());

        // JPA automatically saves changes at the end of the transaction
        return Response.ok(currentInvoice).build();
    }

} // <--- The Class MUST end here