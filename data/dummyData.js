// data/dummyData.js
// Realistic dummy data for testing without a backend

const dummyData = {
  featuredTravelers: [
    {
      username: "maya_wanderlust",
      bio: "Solo female traveler, 40+ countries. Currently in Southeast Asia 🌏",
      profileImage:
        "https://ui-avatars.com/api/?name=Maya+Wanderlust&background=ff6b35&color=fff&size=200",
      travelVibe: "Backpacker",
      interests: ["hiking", "photography", "local food"],
    },
    {
      username: "alex_explorer",
      bio: "Adventure junkie & mountain lover. Let's climb Kilimanjaro!",
      profileImage:
        "https://ui-avatars.com/api/?name=Alex+Explorer&background=2b7a78&color=fff&size=200",
      travelVibe: "Adventure",
      interests: ["mountains", "trekking", "camping"],
    },
    {
      username: "sarah_budget",
      bio: "Traveling the world on $30/day. Budget tips & hostel reviews 💸",
      profileImage:
        "https://ui-avatars.com/api/?name=Sarah+Budget&background=3aafa9&color=fff&size=200",
      travelVibe: "Budget",
      interests: ["budget travel", "hostels", "street food"],
    },
    {
      username: "creator_james",
      bio: "Content creator capturing hidden gems. 📸 100k on IG",
      profileImage:
        "https://ui-avatars.com/api/?name=James+Creator&background=fe6d73&color=fff&size=200",
      travelVibe: "Creator",
      interests: ["photography", "videography", "drone"],
    },
    {
      username: "lena_luxury",
      bio: "Luxury traveler & hotel reviewer. Chasing sunsets in style 🌅",
      profileImage:
        "https://ui-avatars.com/api/?name=Lena+Luxury&background=2274a5&color=fff&size=200",
      travelVibe: "Luxury",
      interests: ["luxury hotels", "fine dining", "spa"],
    },
  ],

  trips: [
    {
      destination: "Bali, Indonesia",
      dates: "Aug 15 - Aug 30, 2026",
      budget: "$600 - $1000",
      description:
        "Island hopping, temples, and beach parties. Open to solo travelers joining.",
      tripType: "Group",
      creator: "maya_wanderlust",
      destinationImage:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80",
      members: ["maya_wanderlust", "alex_explorer"],
    },
    {
      destination: "Interrail Europe",
      dates: "Jul 1 - Jul 25, 2026",
      budget: "$1200 - $1800",
      description:
        "Backpacking through 8 European countries. Eurail pass adventure!",
      tripType: "Adventure",
      creator: "alex_explorer",
      destinationImage:
        "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=600&q=80",
      members: ["alex_explorer"],
    },
    {
      destination: "Thailand Backpacker Trail",
      dates: "Sep 5 - Sep 25, 2026",
      budget: "$400 - $700",
      description:
        "Bangkok → Chiang Mai → Pai → islands. Budget friendly & fun.",
      tripType: "Budget",
      creator: "sarah_budget",
      destinationImage:
        "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600&q=80",
      members: ["sarah_budget", "lena_luxury"],
    },
    {
      destination: "Patagonia Trek",
      dates: "Nov 1 - Nov 15, 2026",
      budget: "$1500 - $2000",
      description: "Torres del Paine W trek. For experienced hikers.",
      tripType: "Adventure",
      creator: "alex_explorer",
      destinationImage:
        "https://images.unsplash.com/photo-1531790742525-1c1d4b3e6e5e?w=600&q=80",
      members: ["alex_explorer", "maya_wanderlust"],
    },
    {
      destination: "California Road Trip",
      dates: "Oct 10 - Oct 20, 2026",
      budget: "$800 - $1200",
      description: "SF → LA via Highway 1. Car camping & national parks.",
      tripType: "Road Trip",
      creator: "creator_james",
      destinationImage:
        "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=600&q=80",
      members: ["creator_james"],
    },
  ],

  posts: [
    {
      username: "maya_wanderlust",
      profileImage:
        "https://ui-avatars.com/api/?name=Maya+Wanderlust&background=ff6b35&color=fff&size=44",
      imageUrl:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80",
      caption:
        "Sunrise at Angkor Wat was absolutely surreal. This has been on my bucket list forever! 🌅",
      destination: "Siem Reap, Cambodia",
      likes: 124,
      liked: false,
      saved: false,
    },
    {
      username: "alex_explorer",
      profileImage:
        "https://ui-avatars.com/api/?name=Alex+Explorer&background=2b7a78&color=fff&size=44",
      imageUrl:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80",
      caption:
        "Summited Mt. Rinjani at 2 AM. The stars and the crater view were out of this world. 🏔️",
      destination: "Lombok, Indonesia",
      likes: 89,
      liked: false,
      saved: false,
    },
    {
      username: "sarah_budget",
      profileImage:
        "https://ui-avatars.com/api/?name=Sarah+Budget&background=3aafa9&color=fff&size=44",
      imageUrl:
        "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=600&q=80",
      caption:
        "Found the best $2 street food in Hanoi! Travel doesn't have to be expensive 🍜",
      destination: "Hanoi, Vietnam",
      likes: 211,
      liked: false,
      saved: false,
    },
    {
      username: "creator_james",
      profileImage:
        "https://ui-avatars.com/api/?name=James+Creator&background=fe6d73&color=fff&size=44",
      imageUrl:
        "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80",
      caption: "Golden hour in Santorini – no filter needed! 📸✨",
      destination: "Santorini, Greece",
      likes: 340,
      liked: false,
      saved: false,
    },
  ],

  notifications: [
    {
      type: "like",
      message: "maya_wanderlust liked your post",
      userImage:
        "https://ui-avatars.com/api/?name=Maya+Wanderlust&background=ff6b35&color=fff&size=40",
      time: "2m ago",
      read: false,
    },
    {
      type: "comment",
      message: "alex_explorer commented on your trip: 'I'm in! 🎒'",
      userImage:
        "https://ui-avatars.com/api/?name=Alex+Explorer&background=2b7a78&color=fff&size=40",
      time: "15m ago",
      read: false,
    },
    {
      type: "trip_request",
      message: "sarah_budget requested to join your Bali trip",
      userImage:
        "https://ui-avatars.com/api/?name=Sarah+Budget&background=3aafa9&color=fff&size=40",
      time: "1h ago",
      read: false,
    },
    {
      type: "like",
      message: "creator_james liked your photo",
      userImage:
        "https://ui-avatars.com/api/?name=James+Creator&background=fe6d73&color=fff&size=40",
      time: "3h ago",
      read: true,
    },
  ],

  testimonials: [
    {
      name: "Emily R.",
      username: "emily_roams",
      avatar:
        "https://ui-avatars.com/api/?name=Emily+R&background=ff6b35&color=fff&size=60",
      text: "I found my entire Southeast Asia travel squad on Vagolio. Not a dating app – just genuine travel friends!",
      rating: 5,
    },
    {
      name: "Marcus T.",
      username: "marcus_travels",
      avatar:
        "https://ui-avatars.com/api/?name=Marcus+T&background=2b7a78&color=fff&size=60",
      text: "Finally a platform for solo travelers that's safe and community-driven. Made my Patagonia trip unforgettable.",
      rating: 5,
    },
    {
      name: "Lena K.",
      username: "lena_adventures",
      avatar:
        "https://ui-avatars.com/api/?name=Lena+K&background=2274a5&color=fff&size=60",
      text: "The group trip feature is a game-changer. Planned a road trip with 4 strangers – now best friends.",
      rating: 5,
    },
  ],

  // Profile page dummy user (for when not logged in)
  currentUserDemo: {
    username: "alex_traveler",
    bio: "🌍 Solo explorer | 30+ countries | Photography lover",
    profileImage:
      "https://ui-avatars.com/api/?name=Alex+Traveler&background=ff6b35&color=fff&size=120",
    vibe: "Backpacker",
    interests: ["hiking", "photography", "food", "local culture"],
    stats: { tripsCreated: 5, tripsJoined: 8, savedPosts: 23, countries: 32 },
  },
};

// Export for use (if using modules, but we'll just make it global)
window.dummyData = dummyData;
