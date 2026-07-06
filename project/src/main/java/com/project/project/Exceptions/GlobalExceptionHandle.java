package com.project.project.Exceptions;

import com.project.project.Exceptions.ApiError;
import com.project.project.Exceptions.BadRequestException;
import com.project.project.Exceptions.ResourceNotFoundException;
import com.project.project.Exceptions.UnauthorizedException;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;

@RestControllerAdvice
public class GlobalExceptionHandle {


    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiError> handle(ResourceNotFoundException ex,
                                           HttpServletRequest req) {

        return build(HttpStatus.NOT_FOUND, ex.getMessage(), req.getRequestURI());
    }

    @ExceptionHandler(BadRequestException.class)
    public ResponseEntity<ApiError> handle(BadRequestException ex,
                                           HttpServletRequest req) {

        return build(HttpStatus.BAD_REQUEST, ex.getMessage(), req.getRequestURI());
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiError> handle(Exception ex,
                                           HttpServletRequest req) {

        return build(HttpStatus.INTERNAL_SERVER_ERROR,
                ex.getMessage(),
                req.getRequestURI());
    }

    private ResponseEntity<ApiError> build(HttpStatus status,
                                           String msg,
                                           String path) {

        return new ResponseEntity<>(
                new ApiError(
                        LocalDateTime.now(),
                        status.value(),
                        status.getReasonPhrase(),
                        msg,
                        path
                ),
                status
        );
    }
}