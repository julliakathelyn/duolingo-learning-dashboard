package com.duometrics.backend.model;

public class ApiError {

    private String message;
    private int status;
    private String error;

    public ApiError(String message, int status, String error) {
        this.message = message;
        this.status = status;
        this.error = error;
    }

    public String getMessage() {
        return message;
    }

    public int getStatus() {
        return status;
    }

    public String getError() {
        return error;
    }

}
