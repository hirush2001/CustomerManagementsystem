package com.cms.exception;

public class NicAlreadyExistsException extends RuntimeException {
    public NicAlreadyExistsException(String nic) {
        super("Customer with NIC '" + nic + "' already exists");
    }
}
