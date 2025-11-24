package com.example.backend;

import org.springframework.r2dbc.core.DatabaseClient;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Service
public class DBService {
    private final DatabaseClient databaseClient;

    private final Integer pageLimit = 30;

    public DBService(DatabaseClient databaseClient) {
        this.databaseClient = databaseClient;
    }

    public Mono<Void> add(String name){
        return databaseClient.sql("INSERT INTO test (name) VALUES (:value)")
                .bind("value", name)
                .then();
    }


    public Flux<TestDTO> get(int page){
        return databaseClient.sql("SELECT * FROM test LIMIT "+pageLimit+" OFFSET "+((page-1)*pageLimit))
                .map(row -> new TestDTO(row.get("id", Long.class),row.get(("name"),String.class)))
                .all();
    }

    public Mono<TestDTO> productById(Long id){
        return databaseClient.sql("SELECT * FROM test WHERE id = :id")
                .bind("id", id)
                .map(row -> new TestDTO(row.get("id", Long.class),row.get(("name"),String.class)))
                .one();
    }
}
