package com.taskmanager.common;

import lombok.Data;
import org.springframework.http.HttpStatus;

@Data
public class Result<T> {
    private int code;
    private String message;
    private T data;

    private Result() {}

    private Result(int code, String message, T data) {
        this.code = code;
        this.message = message;
        this.data = data;
    }

    public static <T> Result<T> success(T data) {
        return new Result<>(HttpStatus.OK.value(), "Success", data);
    }

    public static <T> Result<T> success(String message, T data) {
        return new Result<>(HttpStatus.OK.value(), message, data);
    }

    public static <T> Result<T> success() {
        return success(null);
    }

    public static <T> Result<T> error(int code, String message) {
        return new Result<>(code, message, null);
    }

    public static <T> Result<T> error(String message) {
        return error(HttpStatus.INTERNAL_SERVER_ERROR.value(), message);
    }

    public static <T> Result<T> badRequest(String message) {
        return error(HttpStatus.BAD_REQUEST.value(), message);
    }

    public static <T> Result<T> notFound(String message) {
        return error(HttpStatus.NOT_FOUND.value(), message);
    }
}
