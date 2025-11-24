package com.example.backend;

import jakarta.annotation.PostConstruct;
import org.springframework.r2dbc.core.DatabaseClient;
import org.springframework.stereotype.Component;

@Component
public class Tables {


    private final DatabaseClient databaseClient;

    public Tables(DatabaseClient databaseClient) {
        this.databaseClient = databaseClient;
    }

    @PostConstruct
    public void init(){
        databaseClient.sql("CREATE TABLE IF NOT EXISTS test (" +
                "id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY," +
                "name VARCHAR(100) NOT NULL)")
                .fetch()
                .rowsUpdated()
                .subscribe();
    }
}
