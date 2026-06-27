package com.card.controller;


import com.card.entity.Card;
import com.card.service.CardService;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api")
public class CardController {

    private final CardService cs;

    public CardController(CardService cs) {
        this.cs = cs;
    }

    @GetMapping("/card-trial")
    public Map<String,Object> getCardData(){

         Map<String,Object> response = new HashMap<>();

         response.put("Title","Dynamic Card Details");
         response.put("Number",20);

         return response;
    }


    @PostMapping("/cards")
    public Card addcard(@RequestBody Card card){
        return cs.addCard(card);
    }


    @GetMapping("/list")
    public List<Card>getListOfCards(){

       return cs.getAllCards();
    }




}
