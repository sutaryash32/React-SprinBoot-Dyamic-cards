package com.card.service;

import com.card.entity.Card;
import com.card.repo.CardRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CardService {

    private final CardRepository repo;

    public CardService(CardRepository repo) {
        this.repo = repo;
    }

    public List<Card> getAllCards(){

        return repo.findAll();
    }


    public Card addCard(Card c){
        Card savedCards = repo.save(c);

        return savedCards;
    }


}
