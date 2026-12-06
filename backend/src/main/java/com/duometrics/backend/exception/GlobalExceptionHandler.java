package com.duometrics.backend.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import com.duometrics.backend.model.ApiError;
import org.springframework.web.servlet.resource.NoResourceFoundException;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<ApiError> handleRuntimeException(RuntimeException e) {

        return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ApiError(
                        e.getMessage(),
                        500,
                        "Internal Server Error"));
    }

    @ExceptionHandler(NoResourceFoundException.class)
    public ResponseEntity<ApiError> handleNotFoundException(NoResourceFoundException e) {
        return ResponseEntity
        .status(HttpStatus.NOT_FOUND)
        .body(new ApiError(
                "A rota solicitada não foi encontrada.",
                404,
                "Not Found"));
    }

}