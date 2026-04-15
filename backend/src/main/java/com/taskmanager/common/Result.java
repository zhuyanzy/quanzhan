package com.taskmanager.common;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.time.LocalDateTime;

public class Result<T> {
    private Integer code;
    private String message;
    private T data;
    private LocalDateTime timestamp;

    public Result() {
        this.timestamp = LocalDateTime.now();
    }

    public Result(Integer code, String message, T data) {
        this.code = code;
        this.message = message;
        this.data = data;
        this.timestamp = LocalDateTime.now();
    }

    public static <T> Result<T> success(T data) {
        return new Result<>(HttpStatus.OK.value(), "Success", data);
    }

    public static <T> Result<T> success(String message, T data) {
        return new Result<>(HttpStatus.OK.value(), message, data);
    }

    public static <T> Result<T> created(T data) {
        return new Result<>(HttpStatus.CREATED.value(), "Created", data);
    }

    @SuppressWarnings("unchecked")
    public static <T> Result<T> noContent() {
        return (Result<T>) new Result<>(HttpStatus.NO_CONTENT.value(), "No Content", null);
    }

    public static <T> Result<T> error(HttpStatus status, String message) {
        return new Result<>(status.value(), message, null);
    }

    public static <T> Result<T> badRequest(String message) {
        return new Result<>(HttpStatus.BAD_REQUEST.value(), message, null);
    }

    public static <T> Result<T> notFound(String message) {
        return new Result<>(HttpStatus.NOT_FOUND.value(), message, null);
    }

    public static <T> Result<T> internalError(String message) {
        return new Result<>(HttpStatus.INTERNAL_SERVER_ERROR.value(), message, null);
    }

    @SuppressWarnings("unchecked")
    public ResponseEntity<Result<T>> toResponseEntity() {
        return (ResponseEntity<Result<T>>) (ResponseEntity<?>) ResponseEntity.status(code).body(this);
    }

    public Integer getCode() {
        return code;
    }

    public void setCode(Integer code) {
        this.code = code;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public T getData() {
        return data;
    }

    public void setData(T data) {
        this.data = data;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
}
