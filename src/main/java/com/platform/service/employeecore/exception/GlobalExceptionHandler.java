package com.platform.service.employeecore.exception;

import java.net.URI;
import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.NoSuchElementException;
import org.springframework.core.annotation.AnnotatedElementUtils;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.ErrorResponse;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingRequestHeaderException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ProblemDetail> handleValidation(MethodArgumentNotValidException ex) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(
                HttpStatus.BAD_REQUEST, "Request validation failed");
        pd.setTitle("Validation Error");
        pd.setType(URI.create("urn:problem:validation-error"));
        Map<String, String> fieldErrors = new LinkedHashMap<>();
        for (FieldError fe : ex.getBindingResult().getFieldErrors()) {
            fieldErrors.putIfAbsent(fe.getField(), fe.getDefaultMessage());
        }
        pd.setProperty("errors", fieldErrors);
        pd.setProperty("timestamp", Instant.now().toString());
        return ResponseEntity.badRequest().body(pd);
    }

    @ExceptionHandler({
        MethodArgumentTypeMismatchException.class,
        HttpMessageNotReadableException.class,
        MissingRequestHeaderException.class
    })
    public ResponseEntity<ProblemDetail> handleBadRequest(Exception ex) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(
                HttpStatus.BAD_REQUEST,
                ex.getMessage() != null ? ex.getMessage() : "Malformed request parameter, header, or body");
        pd.setTitle("Bad Request");
        pd.setType(URI.create("urn:problem:bad-request"));
        pd.setProperty("timestamp", Instant.now().toString());
        return ResponseEntity.badRequest().body(pd);
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<ProblemDetail> handleIllegalArgument(IllegalArgumentException ex) {
        String msg = ex.getMessage() != null ? ex.getMessage() : "Invalid argument";
        String lower = msg.toLowerCase(Locale.ROOT);
        boolean conflict = lower.contains("already exists")
                || lower.contains("duplicate")
                || lower.contains("conflict")
                || lower.contains("unique");
        HttpStatus status = conflict ? HttpStatus.CONFLICT : HttpStatus.BAD_REQUEST;
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(status, msg);
        pd.setTitle(conflict ? "Resource Conflict" : "Invalid Request");
        pd.setType(URI.create(conflict ? "urn:problem:conflict" : "urn:problem:invalid-argument"));
        pd.setProperty("timestamp", Instant.now().toString());
        return ResponseEntity.status(status).body(pd);
    }

    @ExceptionHandler({IllegalStateException.class, DataIntegrityViolationException.class})
    public ResponseEntity<ProblemDetail> handleConflict(Exception ex) {
        String msg = ex instanceof DataIntegrityViolationException
                ? "Resource violates uniqueness or relational integrity constraint"
                : (ex.getMessage() != null ? ex.getMessage() : "Invalid resource state");
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, msg);
        pd.setTitle("Resource Conflict");
        pd.setType(URI.create("urn:problem:conflict"));
        pd.setProperty("timestamp", Instant.now().toString());
        return ResponseEntity.status(HttpStatus.CONFLICT).body(pd);
    }

    @ExceptionHandler(NoSuchElementException.class)
    public ResponseEntity<ProblemDetail> handleNoSuchElement(NoSuchElementException ex) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(
                HttpStatus.NOT_FOUND,
                ex.getMessage() != null ? ex.getMessage() : "Requested resource not found");
        pd.setTitle("Resource Not Found");
        pd.setType(URI.create("urn:problem:not-found"));
        pd.setProperty("timestamp", Instant.now().toString());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(pd);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ProblemDetail> handleAnyDomainOrSpringException(Exception ex) {
        if (ex instanceof ErrorResponse er) {
            ProblemDetail body = er.getBody();
            return ResponseEntity.status(er.getStatusCode()).body(body);
        }
        ResponseStatus rs = AnnotatedElementUtils.findMergedAnnotation(ex.getClass(), ResponseStatus.class);
        if (rs != null) {
            HttpStatus st = rs.code() != HttpStatus.INTERNAL_SERVER_ERROR ? rs.code() : rs.value();
            ProblemDetail pd = ProblemDetail.forStatusAndDetail(
                    st, ex.getMessage() != null ? ex.getMessage() : st.getReasonPhrase());
            pd.setTitle(st.getReasonPhrase());
            pd.setProperty("timestamp", Instant.now().toString());
            return ResponseEntity.status(st).body(pd);
        }
        String simpleLower = ex.getClass().getSimpleName().toLowerCase(Locale.ROOT);
        if (simpleLower.contains("notfound")) {
            ProblemDetail pd = ProblemDetail.forStatusAndDetail(
                    HttpStatus.NOT_FOUND,
                    ex.getMessage() != null ? ex.getMessage() : "Requested resource not found");
            pd.setTitle("Resource Not Found");
            pd.setType(URI.create("urn:problem:not-found"));
            pd.setProperty("timestamp", Instant.now().toString());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(pd);
        }
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(
                HttpStatus.INTERNAL_SERVER_ERROR,
                ex.getMessage() != null ? ex.getMessage() : "Unexpected server error");
        pd.setTitle("Internal Server Error");
        pd.setType(URI.create("urn:problem:internal-error"));
        pd.setProperty("timestamp", Instant.now().toString());
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(pd);
    }
}