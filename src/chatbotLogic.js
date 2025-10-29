export const chatbotLogic = (userMessage) => {
  const message = userMessage.toLowerCase().trim();

  // Greeting patterns
  if (message.match(/^(hi|hello|hey|good morning|good afternoon|good evening)/)) {
    return {
      text: "Hello! Welcome to our granite company. I'm here to help you with product information, design ideas, quotes, and more. How can I assist you today?",
      suggestions: ["Show me granite types", "I need a quote", "Design ideas", "Maintenance tips"]
    };
  }

  // Product Information - Granite Types
  if (message.includes('granite') && (message.includes('type') || message.includes('kind') || message.includes('what') || message.includes('show'))) {
    return {
      text: "We offer a wide variety of premium granite types:\n\n• **Black Galaxy** - Deep black with golden specks\n• **Kashmir White** - Elegant white with gray veining\n• **Absolute Black** - Pure black, sleek finish\n• **Tan Brown** - Warm brown with black specks\n• **Blue Pearl** - Stunning blue-gray with shimmer\n• **Santa Cecilia** - Golden beige with burgundy accents\n\nEach type has unique durability and aesthetic qualities. Would you like to know more about a specific type?",
      suggestions: ["Tell me about Black Galaxy", "Prices", "Which is most durable?", "Schedule showroom visit"]
    };
  }

  // Marble Information
  if (message.includes('marble')) {
    return {
      text: "Our marble collection includes:\n\n• **Carrara Marble** - Classic white with gray veining\n• **Calacatta Marble** - Luxurious white with bold veining\n• **Emperador Marble** - Rich brown tones\n• **Statuario Marble** - Premium white with dramatic veining\n\nMarble is perfect for elegant countertops, flooring, and decorative features. It requires more maintenance than granite but offers unmatched beauty.\n\nWhat would you like to know?",
      suggestions: ["Marble vs Granite", "Marble maintenance", "Get a quote", "Design ideas"]
    };
  }

  // Colors
  if (message.includes('color') || message.includes('shade')) {
    return {
      text: "We have granite and marble in various colors:\n\n**Dark Colors:** Black, Dark Brown, Deep Blue\n**Light Colors:** White, Beige, Light Gray\n**Warm Tones:** Tan, Gold, Burgundy\n**Cool Tones:** Blue, Gray, Silver\n\nColors can dramatically affect your space's ambiance. Dark colors add sophistication, while light colors create an open, airy feel.\n\nWhat color palette are you considering?",
      suggestions: ["Show dark options", "Light colored granite", "Kitchen design ideas"]
    };
  }

  // Pricing
  if (message.includes('price') || message.includes('cost') || message.includes('how much') || message.includes('expensive')) {
    return {
      text: "Our pricing varies based on material type, size, and complexity:\n\n**Granite Countertops:**\n• Standard: $40-60 per sq ft\n• Premium: $60-100 per sq ft\n• Exotic: $100-200 per sq ft\n\n**Marble:**\n• Standard: $50-80 per sq ft\n• Premium: $80-150 per sq ft\n\n**Flooring:**\n• Starting at $35 per sq ft\n\nPrices include fabrication. Installation is additional. Would you like a detailed quote for your project?",
      suggestions: ["Yes, get a quote", "What's included?", "Compare materials", "Financing options"]
    };
  }

  // Quotes and Orders
  if (message.includes('quote') || message.includes('estimate') || message.includes('order')) {
    return {
      text: "I'd be happy to help you get a quote! To provide an accurate estimate, I'll need:\n\n1. **Project type** (countertops, flooring, backsplash, etc.)\n2. **Approximate square footage**\n3. **Material preference** (granite, marble, quartz)\n4. **Color/style preference**\n5. **Your location**\n\nYou can also visit our showroom or call us at (555) 123-4567 for a free in-home consultation.\n\nWould you like to schedule a showroom visit?",
      suggestions: ["Schedule visit", "Call me back", "Email quote", "See products"]
    };
  }

  // Design Ideas - Kitchen
  if (message.includes('kitchen') && (message.includes('design') || message.includes('idea') || message.includes('remodel'))) {
    return {
      text: "Great choice! Here are popular kitchen granite design ideas:\n\n**Modern Kitchen:**\n• Black Galaxy or Absolute Black countertops\n• White cabinets for contrast\n• Stainless steel appliances\n\n**Traditional Kitchen:**\n• Tan Brown or Santa Cecilia granite\n• Wood cabinets\n• Warm lighting\n\n**Contemporary Kitchen:**\n• Kashmir White or Blue Pearl\n• Gray cabinets\n• Minimalist design\n\n**Tips:** Match granite veining with cabinet hardware. Consider a contrasting island for visual interest.\n\nWould you like more specific design advice?",
      suggestions: ["Show kitchen examples", "Island ideas", "Backsplash options", "Get a quote"]
    };
  }

  // Design Ideas - Bathroom
  if (message.includes('bathroom') && (message.includes('design') || message.includes('idea') || message.includes('remodel'))) {
    return {
      text: "Bathroom granite creates a spa-like atmosphere! Popular options:\n\n**Vanity Countertops:**\n• Kashmir White - Clean, elegant look\n• Tan Brown - Warm, inviting\n• Black Galaxy - Luxurious, modern\n\n**Shower Walls:**\n• Marble tiles for classic elegance\n• Granite slabs for seamless look\n\n**Flooring:**\n• Polished granite for easy cleaning\n• Textured finish for slip resistance\n\n**Pro Tip:** Use the same material for vanity and shower surround to create cohesion.\n\nNeed help choosing the right material?",
      suggestions: ["Vanity options", "Shower ideas", "Flooring choices", "Get a quote"]
    };
  }

  // Design Ideas - Outdoor
  if (message.includes('outdoor') || message.includes('patio') || message.includes('exterior')) {
    return {
      text: "Granite is perfect for outdoor spaces! Here are some ideas:\n\n**Outdoor Kitchen:**\n• Durable granite countertops\n• Weather-resistant finishes\n• Heat-resistant for grills\n\n**Patio Flooring:**\n• Textured granite tiles\n• Non-slip surface\n• UV-resistant colors\n\n**Fire Pit Surrounds:**\n• Heat-resistant granite\n• Custom shapes available\n\n**Benefits:** Granite withstands weather, doesn't fade, and requires minimal maintenance outdoors.\n\nWhat outdoor project are you planning?",
      suggestions: ["Outdoor kitchen", "Patio flooring", "Fire pit", "Get a quote"]
    };
  }

  // Durability
  if (message.includes('durable') || message.includes('durability') || message.includes('strong') || message.includes('last')) {
    return {
      text: "Granite is one of the most durable natural stones!\n\n**Durability Features:**\n• **Scratch Resistant** - Won't scratch from knives or utensils\n• **Heat Resistant** - Can handle hot pots and pans\n• **Stain Resistant** - When properly sealed\n• **Long-lasting** - Can last 100+ years with proper care\n\n**Comparison:**\n• Granite: Extremely durable, low maintenance\n• Marble: Beautiful but softer, needs more care\n• Quartz: Very durable, non-porous\n\nGranite is ideal for high-traffic areas like kitchens!\n\nWhat's your main concern?",
      suggestions: ["Maintenance tips", "Sealing granite", "Compare materials", "Get a quote"]
    };
  }

  // Installation
  if (message.includes('install') || message.includes('installation')) {
    return {
      text: "Our professional installation ensures perfect results!\n\n**Installation Process:**\n1. **Measurement** - Precise templating of your space\n2. **Fabrication** - Custom cutting and edge finishing\n3. **Preparation** - Site prep and old countertop removal\n4. **Installation** - Expert placement and sealing\n5. **Cleanup** - Complete site cleanup\n\n**Timeline:** Typically 2-3 weeks from measurement to installation\n\n**Warranty:** We offer a 1-year installation warranty\n\nInstallation costs vary by project size. Would you like to schedule a consultation?",
      suggestions: ["Schedule consultation", "Installation cost", "Timeline details", "Warranty info"]
    };
  }

  // Maintenance
  if (message.includes('maintain') || message.includes('maintenance') || message.includes('care') || message.includes('clean')) {
    return {
      text: "Granite maintenance is easy! Here's how to keep it beautiful:\n\n**Daily Care:**\n• Wipe with mild soap and water\n• Use soft cloth or sponge\n• Dry to prevent water spots\n\n**Avoid:**\n• Harsh chemicals or abrasive cleaners\n• Acidic cleaners (vinegar, lemon)\n• Sitting on countertops\n\n**Sealing:**\n• Seal every 1-2 years\n• We offer professional sealing services\n• Test: Drop water - if it beads, seal is good\n\n**Stain Removal:**\n• Blot spills immediately\n• Use baking soda paste for tough stains\n\nWe also offer maintenance packages! Interested?",
      suggestions: ["Sealing service", "Cleaning products", "Stain removal help", "Maintenance package"]
    };
  }

  // Showroom Visit
  if (message.includes('showroom') || message.includes('visit') || message.includes('see') && message.includes('person')) {
    return {
      text: "We'd love to see you at our showroom!\n\n**Location:**\n123 Stone Avenue\nGranite City, ST 12345\n\n**Hours:**\nMonday-Friday: 9am - 6pm\nSaturday: 10am - 4pm\nSunday: Closed\n\n**What to Expect:**\n• View 100+ granite and marble slabs\n• See installed examples\n• Meet with design consultants\n• Get free estimates\n• No appointment needed (but recommended)\n\n**Call us:** (555) 123-4567\n\nWould you like to schedule an appointment?",
      suggestions: ["Schedule appointment", "Get directions", "Call now", "Email us"]
    };
  }

  // Customer Support - Existing Orders
  if (message.includes('order status') || message.includes('my order') || message.includes('track')) {
    return {
      text: "I can help you check your order status!\n\nPlease contact our customer service team with your order number:\n\n**Phone:** (555) 123-4567\n**Email:** orders@graniteco.com\n\n**Typical Timeline:**\n• Order placed → Measurement: 3-5 days\n• Measurement → Fabrication: 1-2 weeks\n• Fabrication → Installation: 3-5 days\n\nYou should have received a confirmation email with tracking details. Need help with anything else?",
      suggestions: ["Call customer service", "Email support", "Installation timeline", "Other questions"]
    };
  }

  // Comparison
  if (message.includes('compare') || message.includes('difference') || message.includes('vs')) {
    return {
      text: "Let me help you compare materials:\n\n**Granite:**\n✓ Extremely durable\n✓ Heat & scratch resistant\n✓ Natural, unique patterns\n✓ Requires periodic sealing\n\n**Marble:**\n✓ Elegant, luxurious look\n✓ Softer, more porous\n✓ Requires more maintenance\n✓ Best for low-traffic areas\n\n**Quartz:**\n✓ Non-porous, no sealing needed\n✓ Consistent patterns\n✓ Very durable\n✓ Not heat resistant\n\nWhich properties matter most to you?",
      suggestions: ["Best for kitchen", "Easiest maintenance", "Most affordable", "Get a quote"]
    };
  }

  // Financing
  if (message.includes('financing') || message.includes('payment plan') || message.includes('afford')) {
    return {
      text: "We offer flexible financing options!\n\n**Payment Plans:**\n• 0% APR for 12 months (qualified buyers)\n• Extended payment plans available\n• No prepayment penalties\n\n**Accepted Payments:**\n• Credit/Debit cards\n• Checks\n• Bank transfers\n• Financing through our partners\n\n**Special Offers:**\nCheck our current promotions for seasonal discounts!\n\nWould you like to discuss financing options for your project?",
      suggestions: ["Apply for financing", "Current promotions", "Get a quote", "Payment methods"]
    };
  }

  // Warranty
  if (message.includes('warranty') || message.includes('guarantee')) {
    return {
      text: "We stand behind our work with comprehensive warranties!\n\n**Product Warranty:**\n• Natural stone defects: Lifetime\n• Fabrication quality: 5 years\n\n**Installation Warranty:**\n• Workmanship: 1 year\n• Seam integrity: 1 year\n\n**What's Covered:**\n• Manufacturing defects\n• Installation issues\n• Seam separation\n\n**Not Covered:**\n• Normal wear and tear\n• Damage from misuse\n• Natural stone variations\n\nWe also offer extended warranty options. Questions?",
      suggestions: ["Extended warranty", "Claim process", "Coverage details", "Get a quote"]
    };
  }

  // Thank you / Goodbye
  if (message.match(/(thank|thanks|appreciate)/)) {
    return {
      text: "You're very welcome! I'm here anytime you need help with granite, marble, or stone products. Feel free to reach out if you have more questions!\n\n**Quick Contact:**\n📞 (555) 123-4567\n📧 info@graniteco.com\n\nHave a wonderful day!",
      suggestions: ["Visit showroom", "Get a quote", "Browse products", "Design ideas"]
    };
  }

  if (message.match(/(bye|goodbye|see you|talk later)/)) {
    return {
      text: "Goodbye! Thanks for chatting with us. We look forward to helping you with your granite project. Don't hesitate to reach out anytime!\n\n**Remember:** Visit our showroom or call (555) 123-4567 for personalized assistance.",
      suggestions: ["Schedule visit", "Get a quote", "Browse products"]
    };
  }

  // Default fallback
  return {
    text: "I'd be happy to help! I can assist you with:\n\n• **Product Information** - Granite types, colors, and materials\n• **Design Ideas** - Kitchen, bathroom, and outdoor inspiration\n• **Quotes & Orders** - Pricing and project estimates\n• **Installation** - Process, timeline, and scheduling\n• **Maintenance** - Care tips and cleaning advice\n• **Customer Support** - Order status and questions\n\nWhat would you like to know more about?",
    suggestions: ["Show products", "Design ideas", "Get a quote", "Maintenance tips"]
  };
};
