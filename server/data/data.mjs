import { hashPassword } from "../utils/crypto.mjs";

export async function seedUsers() {
    return [
        {
            username: 'mario',
            password: await hashPassword('password123')
        },
        {
            username: 'lucia',
            password: await hashPassword('password456')
        }
    ]
}



export function seedCards() {
    return [
        { name: "Your passport expires the day before your flight", image: "images/Your_passport_e.png", misery_index: 85.5 },
        { name: "Lost luggage with all your clothes for a 2-week trip", image: "images/Lost_luggage_wi.png", misery_index: 72 },
        { name: "Food poisoning on the first day of vacation", image: "images/Food_poisoning_.png", misery_index: 68.5 },
        { name: "Flight cancelled due to weather, stuck at airport overnight", image: "images/Flight_cancelle.png", misery_index: 64 },
        { name: "Hotel booking doesn't exist when you arrive", image: "images/Hotel_booking_d.png", misery_index: 78.5 },
        { name: "Rental car breaks down in the middle of nowhere", image: "images/Rental_car_brea.png", misery_index: 71.5 },
        { name: "Wallet stolen on the first day", image: "images/Wallet_stolen_o.png", misery_index: 82 },
        { name: "Sunburn so bad you can't move for 3 days", image: "images/Sunburn_so_bad_.png", misery_index: 45.5 },
        { name: "Miss connecting flight due to delay", image: "images/Miss_connecting.png", misery_index: 58 },
        { name: "Phone dies and you have no offline maps", image: "images/Phone_dies_and_.png", misery_index: 52.5 },
        { name: "Severe turbulence for 6 hours straight", image: "images/Severe_turbulen.png", misery_index: 61 },
        { name: "Bed bugs in your hotel room", image: "images/Bed_bugs_in_you.jpg", misery_index: 74.5 },
        { name: "Traveler's diarrhea ruins your romantic dinner", image: "images/Traveler's_diar.png", misery_index: 56.5 },
        { name: "Camera breaks and you lose all vacation photos", image: "images/Camera_breaks_a.png", misery_index: 67 },
        { name: "Altitude sickness on your mountain hiking trip", image: "images/Altitude_sickne.png", misery_index: 63.5 },
        { name: "Seasickness on a 12-hour ferry ride", image: "images/Seasickness_on_.png", misery_index: 59.5 },
        { name: "Hotel fire alarm goes off every 2 hours all night", image: "images/Hotel_fire_alar.png", misery_index: 48 },
        { name: "Lose your boarding pass right before boarding", image: "images/Lose_your_board.png", misery_index: 35.5 },
        { name: "Customs confiscates your expensive souvenirs", image: "images/Customs_confisc.png", misery_index: 54 },
        { name: "Tour guide abandons group in foreign country", image: "images/Tour_guide_aban.png", misery_index: 89 },
        { name: "Credit cards don't work and no ATMs nearby", image: "images/Credit_cards_do.png", misery_index: 79.5 },      
        { name: "Locked out of hotel room in pajamas", image: "images/Locked_out_of_h.jpg", misery_index: 42 },
        { name: "Flight overbooked, stuck for 2 days", image: "images/Flight_overbook.png", misery_index: 76 },
        { name: "Rental car has accident damage you didn't cause", image: "images/Rental_car_has_.png", misery_index: 73.5 },
        { name: "Pickpocketed while taking tourist photos", image: "images/Pickpocketed_wh.jpeg", misery_index: 55 },
        { name: "Hotel room has no hot water for entire stay", image: "images/Hotel_room_has_.png", misery_index: 44.5 },
        { name: "Lost in foreign city with no one speaking English", image: "images/Lost_in_foreign.png", misery_index: 66 },
        { name: "Severe allergy reaction to local food", image: "images/Severe_allergy_.png", misery_index: 81.5 },
        { name: "Taxi driver overcharges you 10x normal rate", image: "images/Taxi_driver_ove.png", misery_index: 38 },
        { name: "Museum/attraction closed for your entire visit", image: "images/Museum_attracti.png", misery_index: 49.5 },
        { name: "Mosquitoes attack you every night", image: "images/Mosquitoes_atta.png", misery_index: 41 },
        { name: "Train strikes cancel all transportation", image: "images/Train_strikes_c.png", misery_index: 69.5 },
        { name: "Hotel charges hidden fees doubling your bill", image: "images/Hotel_charges_h.png", misery_index: 57.5 },
        { name: "Slip and fall, spraining ankle on day 1", image: "images/Slip_and_fall.png", misery_index: 65.5 },
        { name: "Roommate snores loudly in shared accommodation", image: "images/Roommate_snores.png", misery_index: 32.5 },
        { name: "Weather ruins every outdoor activity planned", image: "images/Weather_ruins_e.png", misery_index: 51 },
        { name: "Tour bus breaks down in desert heat", image: "images/Tour_bus_breaks.png", misery_index: 70 },
        { name: "Hotel wifi doesn't work and you need internet", image: "images/Hotel_wifi_does.png", misery_index: 28 },
        { name: "Airline loses your prescription medication", image: "images/Airline_loses_y.png", misery_index: 87 },
        { name: "Get violently seasick on whale watching tour", image: "images/Get_violently_s.png", misery_index: 60.5 },
        { name: "Hotel elevator breaks, room on 20th floor", image: "images/Hotel_elevator_.png", misery_index: 36 },
        { name: "Flight delayed 8 hours with no compensation", image: "images/Flight_delayed_.png", misery_index: 53.5 },
        { name: "Expensive restaurant gives you food poisoning", image: "images/Expensive_resta.png", misery_index: 62.5 },
        { name: "Sunglasses break on first day at beach resort", image: "images/Sunglasses_brea.png", misery_index: 15.5 },
        { name: "Hotel pool closed for maintenance your whole stay", image: "images/Hotel_pool_clos.png", misery_index: 31 },
        { name: "Cruise ship toilet backs up into your cabin", image: "images/Cruise_ship_toi.png", misery_index: 84 },
        { name: "Rental scooter breaks down on remote island", image: "images/Rental_scooter_.png", misery_index: 75.5 },
        { name: "Hotel restaurant serves only food you're allergic to", image: "images/Hotel_restauran.png", misery_index: 47 },
        { name: "Airport security confiscates your laptop", image: "images/Airport_securit.png", misery_index: 80 },
        { name: "Tour group leaves you behind at rest stop", image: "images/Tour_group_leav.png", misery_index: 77 },
    ]
}