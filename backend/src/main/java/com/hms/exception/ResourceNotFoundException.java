package com.hms.exception;

// Thrown when a requested resource doesn't exist (returns 404)
public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) { super(message); }
}
