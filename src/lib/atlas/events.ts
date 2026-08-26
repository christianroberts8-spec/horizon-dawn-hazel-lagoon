import type { HistoryEvent } from "./types";

export const HISTORY_EVENTS: HistoryEvent[] = [
  { year: -2560, title: "Great Pyramid", blurb: "Khufu’s pyramid rises at Giza." },
  { year: -1792, title: "Hammurabi", blurb: "Babylon’s lawgiver begins his reign." },
  { year: -1200, title: "Bronze Age collapse", blurb: "Palace economies of the eastern Mediterranean fall." },
  { year: -776, title: "First Olympics", blurb: "Games recorded at Olympia." },
  { year: -509, title: "Roman Republic", blurb: "Rome expels its kings." },
  { year: -323, title: "Alexander dies", blurb: "The Macedonian empire fractures among the Diadochi." },
  { year: -221, title: "Qin unifies China", blurb: "The First Emperor joins the warring states." },
  { year: -44, title: "Ides of March", blurb: "Julius Caesar is assassinated in Rome." },
  { year: 14, title: "Augustus dies", blurb: "The principate passes to Tiberius." },
  { year: 330, title: "Constantinople", blurb: "Constantine dedicates his new capital." },
  { year: 476, title: "Western Rome falls", blurb: "Odoacer deposes Romulus Augustulus." },
  { year: 622, title: "Hijra", blurb: "Muhammad’s community moves from Mecca to Medina." },
  { year: 800, title: "Charlemagne", blurb: "Crowned emperor in Rome on Christmas Day." },
  { year: 1066, title: "Hastings", blurb: "Norman conquest of England." },
  { year: 1206, title: "Genghis Khan", blurb: "Temüjin is acclaimed Great Khan." },
  { year: 1347, title: "Black Death", blurb: "Plague reaches the Mediterranean from the steppe." },
  { year: 1453, title: "Fall of Constantinople", blurb: "Ottomans take the Roman capital." },
  { year: 1492, title: "Ocean sea", blurb: "Castile reaches the Caribbean; Granada falls." },
  { year: 1517, title: "Reformation", blurb: "Luther’s theses spread through the Empire." },
  { year: 1588, title: "Spanish Armada", blurb: "Philip II’s fleet fails against England." },
  { year: 1648, title: "Westphalia", blurb: "The Thirty Years’ War ends." },
  { year: 1776, title: "American Independence", blurb: "Thirteen colonies declare a republic." },
  { year: 1789, title: "French Revolution", blurb: "The Estates-General becomes a National Assembly." },
  { year: 1815, title: "Waterloo", blurb: "Napoleon is defeated; the Congress of Vienna holds." },
  { year: 1861, title: "Nation-states", blurb: "Italy unifies; the American Civil War begins." },
  { year: 1914, title: "Great War", blurb: "A July crisis becomes a world war." },
  { year: 1917, title: "Russian Revolution", blurb: "The Romanov empire collapses." },
  { year: 1939, title: "Second World War", blurb: "Germany invades Poland." },
  { year: 1945, title: "United Nations", blurb: "The war ends; a new order is chartered." },
  { year: 1949, title: "People’s Republic", blurb: "The Chinese Civil War ends on the mainland." },
  { year: 1960, title: "Year of Africa", blurb: "Seventeen states gain independence." },
  { year: 1989, title: "Berlin Wall", blurb: "The inner-German border opens." },
  { year: 1991, title: "Soviet Union ends", blurb: "The USSR dissolves into republics." },
  { year: 2001, title: "New century", blurb: "The post-Cold War order is shaken." },
  { year: 2011, title: "South Sudan", blurb: "Africa’s newest UN member becomes independent." },
  { year: 2022, title: "Europe at war", blurb: "Russia invades Ukraine; borders on the map stay schematic." },
];

export function eventsNear(year: number, radius = 8): HistoryEvent[] {
  return HISTORY_EVENTS.filter((e) => Math.abs(e.year - year) <= radius);
}

export function eventAt(year: number): HistoryEvent | undefined {
  return HISTORY_EVENTS.find((e) => e.year === year);
}
