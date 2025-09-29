document.addEventListener('DOMContentLoaded', () => {
    const conversationDisplay = document.getElementById('conversation-display');
    const choicesArea = document.getElementById('choices-area');
    const restartButton = document.getElementById('restart-button');
    const messageBox = document.getElementById('message-box');
    const messageText = document.getElementById('message-text');
    const closeMessageBtn = document.getElementById('close-message-btn');
    const mapModal = document.getElementById('map-modal');
    const closeMapBtn = document.getElementById('close-map-btn');
    const typingIndicator = document.createElement('div');
    typingIndicator.classList.add('message', 'bot-message', 'typing');
    typingIndicator.textContent = 'Digitando...';

    let userSelections = {
        destination: '',
        hotel: '',
        flight: ''
    };

    const conversationNodes = {
        'start': {
            message: 'Olá! 😊 Bem-vindo ao Assistente de Viagens. Estou aqui para ajudar com planos divertidos e dicas incríveis. O que você gostaria de fazer hoje?',
            choices: [
                { text: 'Planejar uma viagem', nextNodeId: 'plan_trip' },
                { text: 'Receber dicas de destinos', nextNodeId: 'destinations_tips' },
                { text: 'Simular reservas', nextNodeId: 'reservations' }
            ]
        },
        'plan_trip': {
            message: 'Que legal! 😄 Vamos planejar sua próxima aventura. Qual continente te anima mais? Escolha uma opção abaixo!',
            choices: [
                { text: 'Europa', nextNodeId: 'europe_destinations' },
                { text: 'Ásia', nextNodeId: 'asia_destinations' },
                { text: 'América do Sul', nextNodeId: 'south_america_destinations' },
                { text: 'América do Norte', nextNodeId: 'north_america_destinations' },
                { text: 'Voltar ao início', nextNodeId: 'start' }
            ]
        },
        'europe_destinations': {
            message: 'Europa é cheia de encanto! 🌍 Qual destino te inspira?',
            choices: [
                { text: 'Paris', nextNodeId: 'paris_details' },
                { text: 'Ibiza', nextNodeId: 'ibiza_details' },
                { text: 'Roma', nextNodeId: 'rome_details' },
                { text: 'Voltar', nextNodeId: 'plan_trip' }
            ]
        },
        'paris_details': {
            message: 'Paris, a cidade do amor! 💖 Com a Torre Eiffel e museus incríveis. O que você quer saber mais?',
            image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
            choices: [
                { text: 'Itinerário sugerido', nextNodeId: 'paris_itinerary' },
                { text: 'Opções de hospedagem', nextNodeId: 'paris_accommodation' },
                { text: 'Voltar', nextNodeId: 'europe_destinations' },
                { text: 'Encerrar conversa', nextNodeId: 'end_conversation' }
            ]
        },
        'paris_itinerary': {
            message: 'Aqui vai um itinerário simples e divertido: Dia 1: Visite a Torre Eiffel. Dia 2: Explore o Louvre. Dia 3: Passeie pelo Rio Sena. Gostou? Quer reservar algo?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'paris_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'paris_accommodation': {
            message: 'Hospedagem em Paris para todos os bolsos! 😊 Qual estilo você prefere?',
            choices: [
                { text: 'Econômica (cerca de €50/noite)', nextNodeId: 'paris_budget_accomm' },
                { text: 'Luxo (cerca de €200/noite)', nextNodeId: 'paris_luxury_accomm' },
                { text: 'Voltar', nextNodeId: 'paris_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'paris_budget_accomm': {
            message: 'Um hostel central e aconchegante por €50/noite. Perfeito para economizar! Quer simular a reserva?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'paris_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'paris_luxury_accomm': {
            message: 'Um hotel de luxo com vista incrível por €200/noite. Uma experiência inesquecível! Quer simular?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'paris_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'ibiza_details': {
            message: 'Ibiza, o paraíso das praias e festas! 🏖️ O que te interessa saber?',
            image: 'https://planetaeuropa.com/wp-content/uploads/IMG_8882-scaled.jpg',
            choices: [
                { text: 'Itinerário sugerido', nextNodeId: 'ibiza_itinerary' },
                { text: 'Opções de hospedagem', nextNodeId: 'ibiza_accommodation' },
                { text: 'Voltar', nextNodeId: 'europe_destinations' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'ibiza_itinerary': {
            message: 'Itinerário relaxante: Dia 1: Praia e sol. Dia 2: Festa na noite. Dia 3: Explorar a ilha. Animado? Vamos reservar!',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'ibiza_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'ibiza_accommodation': {
            message: 'Hospedagem em Ibiza para curtir ao máximo! 🌞 Qual o seu estilo?',
            choices: [
                { text: 'Econômica (cerca de €40/noite)', nextNodeId: 'ibiza_budget_accomm' },
                { text: 'Luxo (cerca de €300/noite)', nextNodeId: 'ibiza_luxury_accomm' },
                { text: 'Voltar', nextNodeId: 'ibiza_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'ibiza_budget_accomm': {
            message: 'Um hostel animado por €40/noite. Ideal para viajantes jovens! Quer prosseguir com a reserva?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'ibiza_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'ibiza_luxury_accomm': {
            message: 'Uma villa luxuosa por €300/noite. Conforto total! Quer simular a reserva?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'ibiza_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'rome_details': {
            message: 'Roma, a cidade eterna! 🏛️ Com o Coliseu e história em cada esquina. O que você quer saber mais?',
            image: 'https://a.travel-assets.com/findyours-php/viewfinder/images/res70/536000/536216-roman-forum.jpg',
            choices: [
                { text: 'Itinerário sugerido', nextNodeId: 'rome_itinerary' },
                { text: 'Opções de hospedagem', nextNodeId: 'rome_accommodation' },
                { text: 'Voltar', nextNodeId: 'europe_destinations' },
                { text: 'Encerrar conversa', nextNodeId: 'end_conversation' }
            ]
        },
        'rome_itinerary': {
            message: 'Itinerário histórico: Dia 1: Coliseu e Fórum Romano. Dia 2: Cidade do Vaticano. Dia 3: Panteão e Piazza Navona. Gostou? Quer reservar algo?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'rome_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'rome_accommodation': {
            message: 'Hospedagem em Roma para todos os estilos! 🏨 Qual prefere?',
            choices: [
                { text: 'Econômica (cerca de €60/noite)', nextNodeId: 'rome_budget_accomm' },
                { text: 'Luxo (cerca de €250/noite)', nextNodeId: 'rome_luxury_accomm' },
                { text: 'Voltar', nextNodeId: 'rome_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'rome_budget_accomm': {
            message: 'Hostel central por €60/noite. Perfeito para explorar! Quer simular a reserva?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'rome_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'rome_luxury_accomm': {
            message: 'Hotel de luxo com charme histórico por €250/noite. Incrível! Quer simular?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'rome_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'asia_destinations': {
            message: 'Ásia é cheia de mistérios e sabores! 🍜 Qual lugar te chama?',
            choices: [
                { text: 'Tóquio', nextNodeId: 'tokyo_details' },
                { text: 'Bangkok', nextNodeId: 'bangkok_details' },
                { text: 'Singapura', nextNodeId: 'singapore_details' },
                { text: 'Voltar', nextNodeId: 'plan_trip' }
            ]
        },
        'tokyo_details': {
            message: 'Tóquio, mistura de futuro e tradição! 🏙️ O que você quer explorar?',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQa91t55hxAmA1UmAgWFFqs5npeitGAxKriw&s',
            choices: [
                { text: 'Itinerário sugerido', nextNodeId: 'tokyo_itinerary' },
                { text: 'Opções de hospedagem', nextNodeId: 'tokyo_accommodation' },
                { text: 'Voltar', nextNodeId: 'asia_destinations' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'tokyo_itinerary': {
            message: 'Itinerário empolgante: Dia 1: Shibuya. Dia 2: Asakusa. Dia 3: Akihabara. Pronto para reservar?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'tokyo_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'tokyo_accommodation': {
            message: 'Hospedagem em Tóquio para todos os gostos! 🛌 Qual prefere?',
            choices: [
                { text: 'Econômica (cerca de €30/noite)', nextNodeId: 'tokyo_budget_accomm' },
                { text: 'Luxo (cerca de €200/noite)', nextNodeId: 'tokyo_luxury_accomm' },
                { text: 'Voltar', nextNodeId: 'tokyo_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'tokyo_budget_accomm': {
            message: 'Capsule hotel moderno por €30/noite. Super prático! Vamos reservar?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'tokyo_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'tokyo_luxury_accomm': {
            message: 'Hotel de luxo com vistas incríveis por €200/noite. Maravilhoso! Quer prosseguir?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'tokyo_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'bangkok_details': {
            message: 'Bangkok, cheia de energia e templos! 🌟 O que te interessa?',
            image: 'https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/blt946ff9e4985c1319/6731c3a64ef1040e96e55bfc/BCC-2024-EXPLORER-BANGKOK-FUN-THINGS-TO-DO-HEADER_MOBILE.jpg?fit=crop&disable=upscale&auto=webp&quality=60&crop=smart',
            choices: [
                { text: 'Itinerário sugerido', nextNodeId: 'bangkok_itinerary' },
                { text: 'Opções de hospedagem', nextNodeId: 'bangkok_accommodation' },
                { text: 'Voltar', nextNodeId: 'asia_destinations' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'bangkok_itinerary': {
            message: 'Itinerário vibrante: Dia 1: Wat Arun. Dia 2: Grand Palace. Dia 3: Mercado local. Gostou? Reservar agora?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'bangkok_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'bangkok_accommodation': {
            message: 'Hospedagem em Bangkok confortável e acessível! 🏨 Qual o seu tipo?',
            choices: [
                { text: 'Econômica (cerca de €20/noite)', nextNodeId: 'bangkok_budget_accomm' },
                { text: 'Luxo (cerca de €150/noite)', nextNodeId: 'bangkok_luxury_accomm' },
                { text: 'Voltar', nextNodeId: 'bangkok_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'bangkok_budget_accomm': {
            message: 'Hostel acolhedor por €20/noite. Ótimo para mochileiros! Vamos simular a reserva?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'bangkok_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'bangkok_luxury_accomm': {
            message: 'Hotel de luxo por €150/noite. Conforto e elegância! Quer prosseguir?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'bangkok_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'singapore_details': {
            message: 'Singapura, uma cidade futurista e vibrante! 🌆 O que te interessa saber?',
            image: 'https://www.dicasdeviagem.com/wp-content/uploads/2020/01/que-fazer-singapura-scaled.jpg',
            choices: [
                { text: 'Itinerário sugerido', nextNodeId: 'singapore_itinerary' },
                { text: 'Opções de hospedagem', nextNodeId: 'singapore_accommodation' },
                { text: 'Voltar', nextNodeId: 'asia_destinations' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'singapore_itinerary': {
            message: 'Itinerário empolgante: Dia 1: Marina Bay Sands. Dia 2: Gardens by the Bay. Dia 3: Sentosa Island. Pronto para reservar?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'singapore_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'singapore_accommodation': {
            message: 'Hospedagem em Singapura para todos os gostos! 🏨 Qual prefere?',
            choices: [
                { text: 'Econômica (cerca de €50/noite)', nextNodeId: 'singapore_budget_accomm' },
                { text: 'Luxo (cerca de €250/noite)', nextNodeId: 'singapore_luxury_accomm' },
                { text: 'Voltar', nextNodeId: 'singapore_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'singapore_budget_accomm': {
            message: 'Hostel moderno por €50/noite. Ótimo para explorar! Vamos reservar?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'singapore_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'singapore_luxury_accomm': {
            message: 'Hotel de luxo com vistas incríveis por €250/noite. Maravilhoso! Quer prosseguir?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'singapore_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'south_america_destinations': {
            message: 'América do Sul é cheia de aventuras e natureza! 🌴 Qual destino te empolga?',
            choices: [
                { text: 'Rio de Janeiro', nextNodeId: 'rio_details' },
                { text: 'Machu Picchu', nextNodeId: 'machu_details' },
                { text: 'Buenos Aires', nextNodeId: 'buenosaires_details' },
                { text: 'Voltar', nextNodeId: 'plan_trip' }
            ]
        },
        'rio_details': {
            message: 'Rio de Janeiro, com praias e vibe animada! 🏖️ O que você quer planejar?',
            image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
            choices: [
                { text: 'Itinerário sugerido', nextNodeId: 'rio_itinerary' },
                { text: 'Opções de hospedagem', nextNodeId: 'rio_accommodation' },
                { text: 'Voltar', nextNodeId: 'south_america_destinations' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'rio_itinerary': {
            message: 'Itinerário divertido: Dia 1: Copacabana. Dia 2: Cristo Redentor. Dia 3: Pão de Açúcar. Vamos reservar?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'rio_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'rio_accommodation': {
            message: 'Hospedagem no Rio para relaxar! 😎 Qual o seu orçamento?',
            choices: [
                { text: 'Econômica (cerca de €20/noite)', nextNodeId: 'rio_budget_accomm' },
                { text: 'Luxo (cerca de €100/noite)', nextNodeId: 'rio_luxury_accomm' },
                { text: 'Voltar', nextNodeId: 'rio_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'rio_budget_accomm': {
            message: 'Hostel na praia por €20/noite. Super acessível! Simular reserva?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'rio_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'rio_luxury_accomm': {
            message: 'Hotel de luxo com vista para o mar por €100/noite. Incrível! Vamos reservar?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'rio_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'machu_details': {
            message: 'Machu Picchu, uma maravilha antiga! 🏞️ O que te interessa?',
            image: 'https://admin.cnnbrasil.com.br/wp-content/uploads/sites/12/2021/08/49598_FB709B6C2250A9FB-1.jpg?w=1200&h=1200&crop=1',
            choices: [
                { text: 'Itinerário sugerido', nextNodeId: 'machu_itinerary' },
                { text: 'Opções de hospedagem', nextNodeId: 'machu_accommodation' },
                { text: 'Voltar', nextNodeId: 'south_america_destinations' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'machu_itinerary': {
            message: 'Itinerário mágico: Dia 1: Cusco. Dia 2: Vale Sagrado. Dia 3: Machu Picchu. Reservar?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'machu_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'machu_accommodation': {
            message: 'Hospedagem perto de Machu Picchu! ⛰️ Qual prefere?',
            choices: [
                { text: 'Econômica (cerca de €30/noite)', nextNodeId: 'machu_budget_accomm' },
                { text: 'Luxo (cerca de €100/noite)', nextNodeId: 'machu_luxury_accomm' },
                { text: 'Voltar', nextNodeId: 'machu_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'machu_budget_accomm': {
            message: 'Guesthouse simples por €30/noite. Confortável e prático! Simular?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'machu_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'machu_luxury_accomm': {
            message: 'Hotel de luxo por €100/noite. Vista espetacular! Vamos reservar?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'machu_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'buenosaires_details': {
            message: 'Buenos Aires, a cidade do tango e da cultura! 💃 O que você quer planejar?',
            image: 'https://cdn2.paraty.es/parkroyal-corpo/images/29581ba3c89a845',
            choices: [
                { text: 'Itinerário sugerido', nextNodeId: 'buenosaires_itinerary' },
                { text: 'Opções de hospedagem', nextNodeId: 'buenosaires_accommodation' },
                { text: 'Voltar', nextNodeId: 'south_america_destinations' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'buenosaires_itinerary': {
            message: 'Itinerário vibrante: Dia 1: San Telmo. Dia 2: La Boca. Dia 3: Recoleta. Vamos reservar?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'buenosaires_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'buenosaires_accommodation': {
            message: 'Hospedagem em Buenos Aires para todos os estilos! 🏨 Qual prefere?',
            choices: [
                { text: 'Econômica (cerca de €25/noite)', nextNodeId: 'buenosaires_budget_accomm' },
                { text: 'Luxo (cerca de €120/noite)', nextNodeId: 'buenosaires_luxury_accomm' },
                { text: 'Voltar', nextNodeId: 'buenosaires_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'buenosaires_budget_accomm': {
            message: 'Hostel charmoso por €25/noite. Perfeito para viajantes! Simular reserva?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'buenosaires_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'buenosaires_luxury_accomm': {
            message: 'Hotel de luxo com estilo por €120/noite. Incrível! Vamos reservar?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'buenosaires_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'north_america_destinations': {
            message: 'América do Norte é cheia de diversão e paisagens! 🇺🇸 Qual lugar te atrai?',
            choices: [
                { text: 'Nova York', nextNodeId: 'newyork_details' },
                { text: 'Grand Canyon', nextNodeId: 'grandcanyon_details' },
                { text: 'Vancouver', nextNodeId: 'vancouver_details' },
                { text: 'Voltar', nextNodeId: 'plan_trip' }
            ]
        },
        'newyork_details': {
            message: 'Nova York, a cidade que nunca dorme! 🗽 O que você quer descobrir?',
            image: 'https://www.remessaonline.com.br/blog/wp-content/uploads/2022/06/morar-em-nova-york.jpg',
            choices: [
                { text: 'Itinerário sugerido', nextNodeId: 'newyork_itinerary' },
                { text: 'Opções de hospedagem', nextNodeId: 'newyork_accommodation' },
                { text: 'Voltar', nextNodeId: 'north_america_destinations' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'newyork_itinerary': {
            message: 'Itinerário emocionante: Dia 1: Times Square. Dia 2: Central Park. Dia 3: Estátua da Liberdade. Vamos reservar?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'newyork_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'newyork_accommodation': {
            message: 'Hospedagem em Nova York para todos os estilos! 🏙️ Qual o seu?',
            choices: [
                { text: 'Econômica (cerca de €80/noite)', nextNodeId: 'newyork_budget_accomm' },
                { text: 'Luxo (cerca de €300/noite)', nextNodeId: 'newyork_luxury_accomm' },
                { text: 'Voltar', nextNodeId: 'newyork_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'newyork_budget_accomm': {
            message: 'Hostel no centro por €80/noite. Prático e divertido! Simular reserva?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'newyork_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'newyork_luxury_accomm': {
            message: 'Hotel de luxo por €300/noite. Elegante e confortável! Quer prosseguir?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'newyork_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'grandcanyon_details': {
            message: 'Grand Canyon, uma maravilha natural! 🌄 O que te interessa?',
            image: 'https://mundoviajar.com.br/wp-content/uploads/2024/04/Design-sem-nome-2024-04-25T171525.590.jpg.webp',
            choices: [
                { text: 'Itinerário sugerido', nextNodeId: 'grandcanyon_itinerary' },
                { text: 'Opções de hospedagem', nextNodeId: 'grandcanyon_accommodation' },
                { text: 'Voltar', nextNodeId: 'north_america_destinations' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'grandcanyon_itinerary': {
            message: 'Itinerário aventureiro: Dia 1: South Rim. Dia 2: Trilhas. Dia 3: Rafting. Animado para reservar?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'grandcanyon_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'grandcanyon_accommodation': {
            message: 'Hospedagem perto do Grand Canyon! 🏕️ Qual estilo?',
            choices: [
                { text: 'Econômica (cerca de €50/noite)', nextNodeId: 'grandcanyon_budget_accomm' },
                { text: 'Luxo (cerca de €200/noite)', nextNodeId: 'grandcanyon_luxury_accomm' },
                { text: 'Voltar', nextNodeId: 'grandcanyon_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'grandcanyon_budget_accomm': {
            message: 'Camping simples por €50/noite. Perto da natureza! Simular?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'grandcanyon_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'grandcanyon_luxury_accomm': {
            message: 'Lodge de luxo por €200/noite. Vista deslumbrante! Vamos reservar?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'grandcanyon_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'vancouver_details': {
            message: 'Vancouver, entre montanhas e mar! 🌊 O que você quer descobrir?',
            image: 'https://media.timeout.com/images/106148123/750/562/image.jpg',
            choices: [
                { text: 'Itinerário sugerido', nextNodeId: 'vancouver_itinerary' },
                { text: 'Opções de hospedagem', nextNodeId: 'vancouver_accommodation' },
                { text: 'Voltar', nextNodeId: 'north_america_destinations' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'vancouver_itinerary': {
            message: 'Itinerário relaxante: Dia 1: Stanley Park. Dia 2: Granville Island. Dia 3: Capilano Suspension Bridge. Vamos reservar?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'vancouver_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'vancouver_accommodation': {
            message: 'Hospedagem em Vancouver para todos os estilos! 🏨 Qual prefere?',
            choices: [
                { text: 'Econômica (cerca de €70/noite)', nextNodeId: 'vancouver_budget_accomm' },
                { text: 'Luxo (cerca de €250/noite)', nextNodeId: 'vancouver_luxury_accomm' },
                { text: 'Voltar', nextNodeId: 'vancouver_details' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'vancouver_budget_accomm': {
            message: 'Hostel central por €70/noite. Ótimo para explorar! Simular reserva?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'vancouver_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'vancouver_luxury_accomm': {
            message: 'Hotel de luxo com vista para o mar por €250/noite. Incrível! Vamos reservar?',
            choices: [
                { text: 'Sim, reservar', nextNodeId: 'reservations' },
                { text: 'Voltar', nextNodeId: 'vancouver_accommodation' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'destinations_tips': {
            message: 'Adoro dar dicas! 📝 Qual região você tem em mente?',
            choices: [
                { text: 'Europa', nextNodeId: 'europe_tips' },
                { text: 'Ásia', nextNodeId: 'asia_tips' },
                { text: 'América do Sul', nextNodeId: 'south_america_tips' },
                { text: 'América do Norte', nextNodeId: 'north_america_tips' },
                { text: 'Voltar', nextNodeId: 'start' }
            ]
        },
        'europe_tips': {
            message: 'Dica para Europa: Use trens para viajar e experimente comidas locais! 😋 Precisa de mais dicas ou planejar?',
            choices: [
                { text: 'Mais dicas', nextNodeId: 'destinations_tips' },
                { text: 'Planejar viagem', nextNodeId: 'plan_trip' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'asia_tips': {
            message: 'Dica para Ásia: Respeite as tradições e prove a street food com cuidado! 🍲 Mais dicas?',
            choices: [
                { text: 'Mais dicas', nextNodeId: 'destinations_tips' },
                { text: 'Planejar viagem', nextNodeId: 'plan_trip' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'south_america_tips': {
            message: 'Dica para América do Sul: Aprenda frases básicas em espanhol e curta a natureza! 🌿 Mais dicas?',
            choices: [
                { text: 'Mais dicas', nextNodeId: 'destinations_tips' },
                { text: 'Planejar viagem', nextNodeId: 'plan_trip' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'north_america_tips': {
            message: 'Dica para América do Norte: Alugue um carro para road trips e experimente fast food local! 🚗 Mais dicas?',
            choices: [
                { text: 'Mais dicas', nextNodeId: 'destinations_tips' },
                { text: 'Planejar viagem', nextNodeId: 'plan_trip' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'reservations': {
            message: 'Vamos simular uma reserva! ✈️ O que você precisa?',
            choices: [
                { text: 'Voos', nextNodeId: 'flights_reservation' },
                { text: 'Hotéis', nextNodeId: 'hotels_reservation' },
                { text: 'Pacotes completos', nextNodeId: 'packages_reservation' },
                { text: 'Voltar', nextNodeId: 'start' }
            ]
        },
        'flights_reservation': {
            message: 'Simulando voos para o seu destino... Tudo pronto! Vamos confirmar o resumo?',
            choices: [
                { text: 'Sim, confirmar', nextNodeId: 'summary_confirmation' },
                { text: 'Voltar', nextNodeId: 'reservations' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'hotels_reservation': {
            message: 'Simulando hotéis no seu destino... Opções encontradas! Vamos confirmar o resumo?',
            choices: [
                { text: 'Sim, confirmar', nextNodeId: 'summary_confirmation' },
                { text: 'Voltar', nextNodeId: 'reservations' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'packages_reservation': {
            message: 'Simulando pacotes completos... Tudo pronto! Vamos confirmar o resumo?',
            choices: [
                { text: 'Sim, confirmar', nextNodeId: 'summary_confirmation' },
                { text: 'Voltar', nextNodeId: 'reservations' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'summary_confirmation': {
            message: () => `Resumo das suas escolhas:\n- Destino: ${userSelections.destination || 'não selecionado'}\n- Hotel: ${userSelections.hotel || 'não selecionado'}\n- Voos: ${userSelections.flight || 'não selecionado'}\nÉ isso mesmo que você quer? 😊`,
            choices: [
                { text: 'Sim, perfeito!', nextNodeId: 'reservation_confirmed' },
                { text: 'Não, quero mudar', nextNodeId: 'plan_trip' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'reservation_confirmed': {
            message: 'Reserva simulada com sucesso! 🎉 Precisa de mais ajuda?',
            choices: [
                { text: 'Nova conversa', nextNodeId: 'start' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'end_conversation': {
            message: 'Foi um prazer ajudar! 😊 Avalie nossa conversa:',
            choices: [
                { text: '⭐⭐⭐⭐⭐', nextNodeId: 'feedback_thanks', rating: 5 },
                { text: '⭐⭐⭐⭐', nextNodeId: 'feedback_thanks', rating: 4 },
                { text: '⭐⭐⭐', nextNodeId: 'feedback_thanks', rating: 3 },
                { text: '⭐⭐', nextNodeId: 'feedback_thanks', rating: 2 },
                { text: '⭐', nextNodeId: 'feedback_thanks', rating: 1 },
                { text: 'Nova conversa', nextNodeId: 'start' }
            ]
        },
        'feedback_thanks': {
            message: 'Obrigado pelo feedback! Volte sempre para mais aventuras. ✈️',
            choices: []
        }
    };

    const destinationMarkers = {
        'europe_destinations': {
            'Paris': [48.8566, 2.3522, 'paris_details'],
            'Ibiza': [38.9088, 1.4324, 'ibiza_details'],
            'Roma': [41.9028, 12.4964, 'rome_details']
        },
        'asia_destinations': {
            'Tóquio': [35.6762, 139.6503, 'tokyo_details'],
            'Bangkok': [13.7563, 100.5018, 'bangkok_details'],
            'Singapura': [1.3521, 103.8198, 'singapore_details']
        },
        'south_america_destinations': {
            'Rio de Janeiro': [-22.9068, -43.1729, 'rio_details'],
            'Machu Picchu': [-13.1631, -72.5450, 'machu_details'],
            'Buenos Aires': [-34.6037, -58.3816, 'buenosaires_details']
        },
        'north_america_destinations': {
            'Nova York': [40.7128, -74.0060, 'newyork_details'],
            'Grand Canyon': [36.1069, -112.1129, 'grandcanyon_details'],
            'Vancouver': [49.2827, -123.1207, 'vancouver_details']
        }
    };

    const continentCenters = {
        'europe_destinations': { center: [50, 10], zoom: 4 },
        'asia_destinations': { center: [30, 100], zoom: 3 },
        'south_america_destinations': { center: [-20, -60], zoom: 3 },
        'north_america_destinations': { center: [40, -100], zoom: 3 }
    };

    let currentNodeId = 'start';
    let userData = { visitedNodes: [], feedback: [] };
    let mapInstance = null;

    function showMessage(message) {
        messageText.textContent = message;
        messageBox.style.display = 'flex';
    }

    function hideMessage() {
        messageBox.style.display = 'none';
    }

    function addMessageToDisplay(text, sender, image) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);
        const textP = document.createElement('p');
        textP.textContent = text;
        messageDiv.appendChild(textP);
        if (image) {
            const img = document.createElement('img');
            img.src = image;
            img.classList.add('destination-img');
            img.alt = 'Imagem do destino';
            messageDiv.appendChild(img);
        }
        conversationDisplay.appendChild(messageDiv);
        conversationDisplay.scrollTop = conversationDisplay.scrollHeight;
    }

    function showTypingIndicator() {
        conversationDisplay.appendChild(typingIndicator);
        conversationDisplay.scrollTop = conversationDisplay.scrollHeight;
    }

    function hideTypingIndicator() {
        if (typingIndicator.parentNode) {
            typingIndicator.parentNode.removeChild(typingIndicator);
        }
    }

    function displayNode(nodeId) {
        const node = conversationNodes[nodeId];
        if (!node) {
            addMessageToDisplay('Ops, algo deu errado. Vamos reiniciar? 😅', 'bot');
            restartConversation();
            return;
        }

        showTypingIndicator();
        setTimeout(() => {
            hideTypingIndicator();
            const messageText = typeof node.message === 'function' ? node.message() : node.message;
            addMessageToDisplay(messageText, 'bot', node.image);
            choicesArea.innerHTML = '';

            node.choices.forEach(choice => {
                const button = document.createElement('button');
                button.classList.add('choice-button');
                if (choice.rating) {
                    button.classList.add('star-rating');
                }
                button.textContent = choice.text;
                button.addEventListener('click', () => handleChoice(choice.text, choice.nextNodeId, choice.rating));
                choicesArea.appendChild(button);
            });

            // Show interactive map for destination selection nodes
            if (destinationMarkers[nodeId]) {
                mapModal.style.display = 'flex';
                const { center, zoom } = continentCenters[nodeId];
                if (mapInstance) {
                    mapInstance.remove();
                }
                mapInstance = L.map('map').setView(center, zoom);
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '&copy; OpenStreetMap'
                }).addTo(mapInstance);

                Object.entries(destinationMarkers[nodeId]).forEach(([text, [lat, lng, nextNodeId]]) => {
                    L.marker([lat, lng]).addTo(mapInstance)
                        .bindPopup(`<b>${text}</b>`)
                        .on('click', () => {
                            handleChoice(text, nextNodeId);
                            mapModal.style.display = 'none';
                        });
                });
            }

            localStorage.setItem('currentNodeId', currentNodeId);
            localStorage.setItem('conversationHistory', conversationDisplay.innerHTML);

            if (nodeId === 'feedback_thanks') {
                localStorage.setItem('userData', JSON.stringify(userData));
            }
        }, 500);
    }

    function handleChoice(choiceText, nextNodeId, rating) {
        addMessageToDisplay(choiceText, 'user');
        if (rating) {
            userData.feedback.push(rating);
        }
        updateSelections(choiceText, nextNodeId);
        currentNodeId = nextNodeId;
        displayNode(currentNodeId);
    }

    function updateSelections(choiceText, nextNodeId) {
        // Atualizar destino
        const destinations = {
            'paris_details': 'Paris',
            'ibiza_details': 'Ibiza',
            'rome_details': 'Roma',
            'tokyo_details': 'Tóquio',
            'bangkok_details': 'Bangkok',
            'singapore_details': 'Singapura',
            'rio_details': 'Rio de Janeiro',
            'machu_details': 'Machu Picchu',
            'buenosaires_details': 'Buenos Aires',
            'newyork_details': 'Nova York',
            'grandcanyon_details': 'Grand Canyon',
            'vancouver_details': 'Vancouver'
        };
        if (destinations[nextNodeId]) {
            userSelections.destination = destinations[nextNodeId];
        }

        // Atualizar hotel
        if (choiceText.includes('Econômica') || choiceText.includes('Luxo')) {
            userSelections.hotel = choiceText;
        }

        // Atualizar voos ou pacotes
        if (nextNodeId === 'flights_reservation') {
            userSelections.flight = `Voos simulados para ${userSelections.destination || 'destino não especificado'}`;
        } else if (nextNodeId === 'hotels_reservation') {
            if (!userSelections.hotel) {
                userSelections.hotel = `Hotel simulado em ${userSelections.destination || 'destino não especificado'}`;
            }
        } else if (nextNodeId === 'packages_reservation') {
            userSelections.flight = `Pacote com voos para ${userSelections.destination || 'destino não especificado'}`;
            if (!userSelections.hotel) {
                userSelections.hotel = `Pacote com hotel em ${userSelections.destination || 'destino não especificado'}`;
            }
        }
    }

    function restartConversation() {
        conversationDisplay.innerHTML = '';
        addMessageToDisplay('Bem-vindo(a) ao Assistente de Viagens! 😊', 'bot');
        currentNodeId = 'start';
        userSelections = { destination: '', hotel: '', flight: '' };
        localStorage.removeItem('currentNodeId');
        localStorage.removeItem('conversationHistory');
        displayNode(currentNodeId);
    }

    restartButton.addEventListener('click', restartConversation);
    closeMessageBtn.addEventListener('click', hideMessage);
    messageBox.addEventListener('click', (e) => {
        if (e.target === messageBox) hideMessage();
    });
    closeMapBtn.addEventListener('click', () => {
        mapModal.style.display = 'none';
    });
    mapModal.addEventListener('click', (e) => {
        if (e.target === mapModal) mapModal.style.display = 'none';
    });

    const savedNodeId = localStorage.getItem('currentNodeId');
    const savedHistory = localStorage.getItem('conversationHistory');
    if (savedNodeId && savedHistory) {
        currentNodeId = savedNodeId;
        conversationDisplay.innerHTML = savedHistory;
        displayNode(currentNodeId);
    } else {
        displayNode(currentNodeId);
    }
});