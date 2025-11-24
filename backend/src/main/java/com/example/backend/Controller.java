package com.example.backend;

import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class Controller {

    private final DBService dbService;

    public Controller(DBService dbService) {
        this.dbService = dbService;
    }

    @PostMapping("/test")
    public Mono<Void> test(@RequestBody Map map){
        String value = (String) map.get("data");
      return dbService.add(value);
    }

    @GetMapping("/get/{page}")
    public Flux<TestDTO> get(@PathVariable("page") String page){
       return dbService.get(Integer.parseInt(page));
    }

    @GetMapping("/product/{id}")
    public Mono<TestDTO> getProductById(@PathVariable("id") Long id){
       return dbService.productById(id);
    }
}
