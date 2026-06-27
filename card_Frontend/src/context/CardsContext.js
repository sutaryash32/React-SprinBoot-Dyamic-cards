import { createContext, useContext } from "react";

export const CardsContext = createContext();

export const useCards = ()=> useContext(CardsContext)