export type RoomCard = {
  id: string;
  name: string;
  desc: string;
  image: string;
  images?: string[];
  price: string;
  bookingUrl: string;
};

export const ROOMS_CARDS: RoomCard[] = [
  {
    id: 'room-double',
    name: 'Double Room — Private Bath',
    desc: '20 m² · Terrace · Sea and city views · Private bath · Soundproofing · Free Wi‑Fi · 2 twin beds. Entire unit on the ground floor, wheelchair accessible. Outdoor furniture and outdoor dining area. Wardrobe, clothes rack, drying rack. Board games / puzzles. Carbon monoxide detector.',
    image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/763294414.jpg?k=78ccf2074d9b0f4edd9eeab0da7cdae0ed16e16be9dfe4039543d102de3749a5&o=',
    images: [
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/763294414.jpg?k=78ccf2074d9b0f4edd9eeab0da7cdae0ed16e16be9dfe4039543d102de3749a5&o=',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/764051572.jpg?k=3acea6fa4dd338d44100aa71ee026c1f7e565663b7bef5845f0b0378931c63bf&o=',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/764051573.jpg?k=2401c445bbd3e00855a21b8d514f7aad7131dd6d034f040cfc1c5ed4cd01b2ec&o=',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/763294366.jpg?k=748637656305935b4d7aab06e96640433ccfa17fd1a191b70da8ac3c0741262b&o='
    ],
    price: 'From €— (seasonal)',
    bookingUrl: 'https://www.booking.com/hotel/ma/ifni-sunset.en-gb.html'
  },
  {
    id: 'room-triple',
    name: 'Triple Room — Private Bath',
    desc: '30 m² · Terrace · Sea and city views · Private bath · Soundproofing · Free Wi‑Fi · 3 single beds. Upper floors accessible by stairs only. Outdoor furniture and outdoor dining area. Wardrobe, clothes rack, drying rack. Board games / puzzles. Carbon monoxide detector.',
    image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/764866815.jpg?k=ce1888d9cc3013fc919fc443b42ab3815042a0224200443a9b782b6239dd0c59&o=',
    images: [
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/764866815.jpg?k=ce1888d9cc3013fc919fc443b42ab3815042a0224200443a9b782b6239dd0c59&o=',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/763294446.jpg?k=95e064d003fd3de251e0769115a29f46570da324b094a3d36e9476efd1ca6adb&o=',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/764875484.jpg?k=f1a13cdbd8b656b9e5fd2d58b51048e8ac19fddb3dea9fa98ad964ff21f2cc33&o=',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/763294452.jpg?k=3e4a38e8feb603440614d2db7f8b34b3a4817e266e53ddd73841c3d5ddc3a804&o='
    ],
    price: 'From €— (seasonal)',
    bookingUrl: 'https://www.booking.com/hotel/ma/ifni-sunset.en-gb.html'
  },
  {
    id: 'room-mixed-dorm',
    name: 'Mixed Shared Dormitory — Private Bath',
    desc: '50 m² · Terrace · Sea, garden, mountain and city views · Private bath · Soundproofing · Free Wi‑Fi · 6 single beds. Upper floors accessible by stairs only. Outdoor furniture and outdoor dining area. Wardrobe, clothes rack, drying rack. Board games / puzzles. Carbon monoxide detector.',
    image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/763294489.jpg?k=8a8b868f573c793681d29f9e8f99686786be51df35bd3b1f8e5baaca61798019&o=',
    images: [
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/763294489.jpg?k=8a8b868f573c793681d29f9e8f99686786be51df35bd3b1f8e5baaca61798019&o=',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/764502006.jpg?k=80223896cb260ff94c6f536b0e15c302dcb6210480182186329cc4f012c0f69d&o=',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/764867092.jpg?k=4aa6a1f9123604a6b50249cbb0a106cc4e1a8de1a0c0a25bd6042ee99c3772c7&o=',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/763294384.jpg?k=cf2c1e6096468f610cefc97e31ad969999d6b9d27d905a7178812ffc8520a84e&o='
    ],
    price: 'From €— (seasonal)',
    bookingUrl: 'https://www.booking.com/hotel/ma/ifni-sunset.en-gb.html'
  },
  {
    id: 'room-sea-view',
    name: 'Double Room with Sea View',
    desc: '40 m² · Terrace · Sea and city views · Private bath · Soundproofing · Free Wi‑Fi · 2 twin beds. The spacious double room offers soundproofed walls, a wardrobe and a terrace with sea views, plus a private bathroom with a walk‑in shower. Outdoor furniture and outdoor dining area. Socket near the bed. Wardrobe, clothes rack, drying rack. Board games / puzzles. Carbon monoxide detector.',
    image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/763294375.jpg?k=c90f0ff63b919f5b9b3577bafa32bcefeb9ff13fafc9e07f738a93f47a6f8913&o=',
    images: [
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/763294375.jpg?k=c90f0ff63b919f5b9b3577bafa32bcefeb9ff13fafc9e07f738a93f47a6f8913&o=',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/764051575.jpg?k=f94113bda817060ddd87f7914ea22f38887cb418ba6a50181623ca92ba37eae3&o=',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/768648119.jpg?k=13aa82c9584fb0ce0163a02e4965f58b47ecef0252f9e02d691603af1933c492&o=',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/768648122.jpg?k=24bc739bc28e07ad9741d9082ebf022740cd531276c5a0a96db43b9ce2ed6130&o='
    ],
    price: 'From €— (seasonal)',
    bookingUrl: 'https://www.booking.com/hotel/ma/ifni-sunset.en-gb.html'
  }
];