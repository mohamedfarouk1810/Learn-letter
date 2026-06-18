// ===== DATA =====
const arabicLetters = [
    { letter: 'أ', name: 'ألف', examples: [
        { word: 'أسد', image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=200&h=200&fit=crop', meaning: 'Lion' },
        { word: 'أرنب', image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=200&h=200&fit=crop', meaning: 'Rabbit' },
        { word: 'أناناس', image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=200&h=200&fit=crop', meaning: 'Pineapple' }
    ]},
    { letter: 'ب', name: 'باء', examples: [
        { word: 'بطة', image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=200&h=200&fit=crop', meaning: 'Duck' },
        { word: 'بيت', image: 'https://images.unsplash.com/photo-1518780664697-55e410ad8e9b?w=200&h=200&fit=crop', meaning: 'House' },
        { word: 'بطيخ', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=200&h=200&fit=crop', meaning: 'Watermelon' }
    ]},
    { letter: 'ت', name: 'تاء', examples: [
        { word: 'تفاح', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200&h=200&fit=crop', meaning: 'Apple' },
        { word: 'تاج', image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=200&h=200&fit=crop', meaning: 'Crown' },
        { word: 'تمر', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200&h=200&fit=crop', meaning: 'Dates' }
    ]},
    { letter: 'ث', name: 'ثاء', examples: [
        { word: 'ثعلب', image: 'https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=200&h=200&fit=crop', meaning: 'Fox' },
        { word: 'ثوم', image: 'https://images.unsplash.com/photo-1615477056762-1c778df62463?w=200&h=200&fit=crop', meaning: 'Garlic' },
        { word: 'ثوب', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=200&h=200&fit=crop', meaning: 'Dress' }
    ]},
    { letter: 'ج', name: 'جيم', examples: [
        { word: 'جمل', image: 'https://images.unsplash.com/photo-1558960214-f4283a743867?w=200&h=200&fit=crop', meaning: 'Camel' },
        { word: 'جزر', image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=200&h=200&fit=crop', meaning: 'Carrots' },
        { word: 'جرس', image: 'https://images.unsplash.com/photo-1517260739337-6799d239ce83?w=200&h=200&fit=crop', meaning: 'Bell' }
    ]},
    { letter: 'ح', name: 'حاء', examples: [
        { word: 'حصان', image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=200&h=200&fit=crop', meaning: 'Horse' },
        { word: 'حليب', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200&h=200&fit=crop', meaning: 'Milk' },
        { word: 'حمار', image: 'https://images.unsplash.com/photo-1521218590470-7bc75b4f0f9e?w=200&h=200&fit=crop', meaning: 'Donkey' }
    ]},
    { letter: 'خ', name: 'خاء', examples: [
        { word: 'خروف', image: 'https://images.unsplash.com/photo-1484557985045-edf25e08da73?w=200&h=200&fit=crop', meaning: 'Sheep' },
        { word: 'خبز', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&h=200&fit=crop', meaning: 'Bread' },
        { word: 'خوخ', image: 'https://images.unsplash.com/photo-1629753250291-979952613877?w=200&h=200&fit=crop', meaning: 'Peach' }
    ]},
    { letter: 'د', name: 'دال', examples: [
        { word: 'ديك', image: 'https://images.unsplash.com/photo-1548550025-2e3a582e90d4?w=200&h=200&fit=crop', meaning: 'Rooster' },
        { word: 'دب', image: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?w=200&h=200&fit=crop', meaning: 'Bear' },
        { word: 'دولفين', image: 'https://images.unsplash.com/photo-1607153333879-c174d265f1d2?w=200&h=200&fit=crop', meaning: 'Dolphin' }
    ]},
    { letter: 'ذ', name: 'ذال', examples: [
        { word: 'ذئب', image: 'https://images.unsplash.com/photo-1564166174574-0966e6b94198?w=200&h=200&fit=crop', meaning: 'Wolf' },
        { word: 'ذهب', image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=200&h=200&fit=crop', meaning: 'Gold' },
        { word: 'ذرة', image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=200&h=200&fit=crop', meaning: 'Corn' }
    ]},
    { letter: 'ر', name: 'راء', examples: [
        { word: 'رجل', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop', meaning: 'Man' },
        { word: 'رصاص', image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=200&h=200&fit=crop', meaning: 'Pencil' },
        { word: 'روتين', image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=200&h=200&fit=crop', meaning: 'Routine' }
    ]},
    { letter: 'ز', name: 'زاي', examples: [
        { word: 'زرافة', image: 'https://images.unsplash.com/photo-1547721064-da6cfb341d50?w=200&h=200&fit=crop', meaning: 'Giraffe' },
        { word: 'زهرة', image: 'https://images.unsplash.com/photo-1490750967868-88aa4446a27f?w=200&h=200&fit=crop', meaning: 'Flower' },
        { word: 'زيتون', image: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=200&h=200&fit=crop', meaning: 'Olives' }
    ]},
    { letter: 'س', name: 'سين', examples: [
        { word: 'سمكة', image: 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=200&h=200&fit=crop', meaning: 'Fish' },
        { word: 'ساعة', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=200&h=200&fit=crop', meaning: 'Clock' },
        { word: 'سيف', image: 'https://images.unsplash.com/photo-1598556862356-b8090245c82e?w=200&h=200&fit=crop', meaning: 'Sword' }
    ]},
    { letter: 'ش', name: 'شين', examples: [
        { word: 'شمس', image: 'https://images.unsplash.com/photo-1614730341194-75c607400070?w=200&h=200&fit=crop', meaning: 'Sun' },
        { word: 'شجرة', image: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=200&h=200&fit=crop', meaning: 'Tree' },
        { word: 'شوكولاتة', image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=200&h=200&fit=crop', meaning: 'Chocolate' }
    ]},
    { letter: 'ص', name: 'صاد', examples: [
        { word: 'صقر', image: 'https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=200&h=200&fit=crop', meaning: 'Falcon' },
        { word: 'صندوق', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop', meaning: 'Box' },
        { word: 'صابون', image: 'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=200&h=200&fit=crop', meaning: 'Soap' }
    ]},
    { letter: 'ض', name: 'ضاد', examples: [
        { word: 'ضفدع', image: 'https://images.unsplash.com/photo-1559253664-ca249d4608c6?w=200&h=200&fit=crop', meaning: 'Frog' },
        { word: 'ضوء', image: 'https://images.unsplash.com/photo-1508615039623-a25605d2b022?w=200&h=200&fit=crop', meaning: 'Light' },
        { word: 'ضابط', image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=200&h=200&fit=crop', meaning: 'Officer' }
    ]},
    { letter: 'ط', name: 'طاء', examples: [
        { word: 'طائر', image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=200&h=200&fit=crop', meaning: 'Bird' },
        { word: 'طماطم', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=200&h=200&fit=crop', meaning: 'Tomato' },
        { word: 'طبيب', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop', meaning: 'Doctor' }
    ]},
    { letter: 'ظ', name: 'ظاء', examples: [
        { word: 'ظرف', image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=200&h=200&fit=crop', meaning: 'Envelope' },
        { word: 'ظلام', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=200&h=200&fit=crop', meaning: 'Darkness' },
        { word: 'ظبي', image: 'https://images.unsplash.com/photo-1552410260-0fd9b577ab6c?w=200&h=200&fit=crop', meaning: 'Gazelle' }
    ]},
    { letter: 'ع', name: 'عين', examples: [
        { word: 'عنب', image: 'https://images.unsplash.com/photo-1537640538965-1756cd580d0f?w=200&h=200&fit=crop', meaning: 'Grapes' },
        { word: 'عصفور', image: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=200&h=200&fit=crop', meaning: 'Sparrow' },
        { word: 'عسل', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=200&h=200&fit=crop', meaning: 'Honey' }
    ]},
    { letter: 'غ', name: 'غين', examples: [
        { word: 'غزال', image: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?w=200&h=200&fit=crop', meaning: 'Deer' },
        { word: 'غيمة', image: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=200&h=200&fit=crop', meaning: 'Cloud' },
        { word: 'غرفة', image: 'https://images.unsplash.com/photo-1598928506311-c55ez91b6345?w=200&h=200&fit=crop', meaning: 'Room' }
    ]},
    { letter: 'ف', name: 'فاء', examples: [
        { word: 'فيل', image: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=200&h=200&fit=crop', meaning: 'Elephant' },
        { word: 'فراشة', image: 'https://images.unsplash.com/photo-1559253664-ca249d4608c6?w=200&h=200&fit=crop', meaning: 'Butterfly' },
        { word: 'فراولة', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=200&h=200&fit=crop', meaning: 'Strawberry' }
    ]},
    { letter: 'ق', name: 'قاف', examples: [
        { word: 'قمر', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=200&h=200&fit=crop', meaning: 'Moon' },
        { word: 'قلم', image: 'https://images.unsplash.com/photo-1583485088034-697b25bc1d25?w=200&h=200&fit=crop', meaning: 'Pen' },
        { word: 'قطة', image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=200&h=200&fit=crop', meaning: 'Cat' }
    ]},
    { letter: 'ك', name: 'كاف', examples: [
        { word: 'كلب', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&h=200&fit=crop', meaning: 'Dog' },
        { word: 'كتاب', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200&h=200&fit=crop', meaning: 'Book' },
        { word: 'كرسي', image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=200&h=200&fit=crop', meaning: 'Chair' }
    ]},
    { letter: 'ل', name: 'لام', examples: [
        { word: 'ليمون', image: 'https://images.unsplash.com/photo-1590502593747-42a996133562?w=200&h=200&fit=crop', meaning: 'Lemon' },
        { word: 'لعبة', image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=200&h=200&fit=crop', meaning: 'Toy' },
        { word: 'ليل', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=200&h=200&fit=crop', meaning: 'Night' }
    ]},
    { letter: 'م', name: 'ميم', examples: [
        { word: 'موز', image: 'https://images.unsplash.com/photo-1571771894821-ce9f6f6c0ddd?w=200&h=200&fit=crop', meaning: 'Banana' },
        { word: 'ماء', image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=200&h=200&fit=crop', meaning: 'Water' },
        { word: 'مفتاح', image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=200&h=200&fit=crop', meaning: 'Key' }
    ]},
    { letter: 'ن', name: 'نون', examples: [
        { word: 'نحلة', image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=200&h=200&fit=crop', meaning: 'Bee' },
        { word: 'نمر', image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=200&h=200&fit=crop', meaning: 'Tiger' },
        { word: 'نجمة', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=200&h=200&fit=crop', meaning: 'Star' }
    ]},
    { letter: 'ه', name: 'هاء', examples: [
        { word: 'هدهد', image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=200&h=200&fit=crop', meaning: 'Hoopoe' },
        { word: 'هرم', image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=200&h=200&fit=crop', meaning: 'Pyramid' },
        { word: 'هاتف', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&h=200&fit=crop', meaning: 'Phone' }
    ]},
    { letter: 'و', name: 'واو', examples: [
        { word: 'ورد', image: 'https://images.unsplash.com/photo-1490750967868-88aa4446a27f?w=200&h=200&fit=crop', meaning: 'Rose' },
        { word: 'ولد', image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=200&h=200&fit=crop', meaning: 'Boy' },
        { word: 'وقت', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=200&h=200&fit=crop', meaning: 'Time' }
    ]},
    { letter: 'ي', name: 'ياء', examples: [
        { word: 'يد', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop', meaning: 'Hand' },
        { word: 'يمامة', image: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=200&h=200&fit=crop', meaning: 'Dove' },
        { word: 'يسر', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=200&h=200&fit=crop', meaning: 'Ease' }
    ]}
];

const frenchLetters = [
    { letter: 'A', name: 'A', examples: [
        { word: 'Avion', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=200&h=200&fit=crop', meaning: 'Airplane' },
        { word: 'Arbre', image: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=200&h=200&fit=crop', meaning: 'Tree' },
        { word: 'Abeille', image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=200&h=200&fit=crop', meaning: 'Bee' }
    ]},
    { letter: 'B', name: 'B', examples: [
        { word: 'Bateau', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=200&h=200&fit=crop', meaning: 'Boat' },
        { word: 'Ballon', image: 'https://images.unsplash.com/photo-1534158914592-062992fbe900?w=200&h=200&fit=crop', meaning: 'Ball' },
        { word: 'Banane', image: 'https://images.unsplash.com/photo-1571771894821-ce9f6f6c0ddd?w=200&h=200&fit=crop', meaning: 'Banana' }
    ]},
    { letter: 'C', name: 'C', examples: [
        { word: 'Chat', image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=200&h=200&fit=crop', meaning: 'Cat' },
        { word: 'Chien', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&h=200&fit=crop', meaning: 'Dog' },
        { word: 'Coeur', image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=200&h=200&fit=crop', meaning: 'Heart' }
    ]},
    { letter: 'D', name: 'D', examples: [
        { word: 'Dauphin', image: 'https://images.unsplash.com/photo-1607153333879-c174d265f1d2?w=200&h=200&fit=crop', meaning: 'Dolphin' },
        { word: 'Dent', image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=200&h=200&fit=crop', meaning: 'Tooth' },
        { word: 'Drapeau', image: 'https://images.unsplash.com/photo-1552083375-1447ce886485?w=200&h=200&fit=crop', meaning: 'Flag' }
    ]},
    { letter: 'E', name: 'E', examples: [
        { word: 'Éléphant', image: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=200&h=200&fit=crop', meaning: 'Elephant' },
        { word: 'Étoile', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=200&h=200&fit=crop', meaning: 'Star' },
        { word: 'École', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=200&h=200&fit=crop', meaning: 'School' }
    ]},
    { letter: 'F', name: 'F', examples: [
        { word: 'Fleur', image: 'https://images.unsplash.com/photo-1490750967868-88aa4446a27f?w=200&h=200&fit=crop', meaning: 'Flower' },
        { word: 'Feu', image: 'https://images.unsplash.com/photo-1517260739337-6799d239ce83?w=200&h=200&fit=crop', meaning: 'Fire' },
        { word: 'Fraise', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=200&h=200&fit=crop', meaning: 'Strawberry' }
    ]},
    { letter: 'G', name: 'G', examples: [
        { word: 'Girafe', image: 'https://images.unsplash.com/photo-1547721064-da6cfb341d50?w=200&h=200&fit=crop', meaning: 'Giraffe' },
        { word: 'Gâteau', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&h=200&fit=crop', meaning: 'Cake' },
        { word: 'Glace', image: 'https://images.unsplash.com/photo-1560008581-09826d1de69e?w=200&h=200&fit=crop', meaning: 'Ice Cream' }
    ]},
    { letter: 'H', name: 'H', examples: [
        { word: 'Hibou', image: 'https://images.unsplash.com/photo-1579264688258-479e424835a0?w=200&h=200&fit=crop', meaning: 'Owl' },
        { word: 'Hôpital', image: 'https://images.unsplash.com/photo-1587351021759-3e566b911af7?w=200&h=200&fit=crop', meaning: 'Hospital' },
        { word: 'Hélicoptère', image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=200&h=200&fit=crop', meaning: 'Helicopter' }
    ]},
    { letter: 'I', name: 'I', examples: [
        { word: 'Ile', image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=200&h=200&fit=crop', meaning: 'Island' },
        { word: 'Igloo', image: 'https://images.unsplash.com/photo-1518182170546-0766ba6f6a56?w=200&h=200&fit=crop', meaning: 'Igloo' },
        { word: 'Insecte', image: 'https://images.unsplash.com/photo-1559253664-ca249d4608c6?w=200&h=200&fit=crop', meaning: 'Insect' }
    ]},
    { letter: 'J', name: 'J', examples: [
        { word: 'Jus', image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=200&h=200&fit=crop', meaning: 'Juice' },
        { word: 'Jardin', image: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=200&h=200&fit=crop', meaning: 'Garden' },
        { word: 'Jouet', image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=200&h=200&fit=crop', meaning: 'Toy' }
    ]},
    { letter: 'K', name: 'K', examples: [
        { word: 'Kangourou', image: 'https://images.unsplash.com/photo-1575699914911-0027c7b95ee6?w=200&h=200&fit=crop', meaning: 'Kangaroo' },
        { word: 'Kiwi', image: 'https://images.unsplash.com/photo-1585059895524-72359e06133a?w=200&h=200&fit=crop', meaning: 'Kiwi' },
        { word: 'Kayak', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=200&h=200&fit=crop', meaning: 'Kayak' }
    ]},
    { letter: 'L', name: 'L', examples: [
        { word: 'Lion', image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=200&h=200&fit=crop', meaning: 'Lion' },
        { word: 'Lune', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=200&h=200&fit=crop', meaning: 'Moon' },
        { word: 'Livre', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200&h=200&fit=crop', meaning: 'Book' }
    ]},
    { letter: 'M', name: 'M', examples: [
        { word: 'Maison', image: 'https://images.unsplash.com/photo-1518780664697-55e410ad8e9b?w=200&h=200&fit=crop', meaning: 'House' },
        { word: 'Mère', image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=200&h=200&fit=crop', meaning: 'Mother' },
        { word: 'Médicament', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200&h=200&fit=crop', meaning: 'Medicine' }
    ]},
    { letter: 'N', name: 'N', examples: [
        { word: 'Nid', image: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=200&h=200&fit=crop', meaning: 'Nest' },
        { word: 'Nuage', image: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=200&h=200&fit=crop', meaning: 'Cloud' },
        { word: 'Nuit', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=200&h=200&fit=crop', meaning: 'Night' }
    ]},
    { letter: 'O', name: 'O', examples: [
        { word: 'Oiseau', image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=200&h=200&fit=crop', meaning: 'Bird' },
        { word: 'Orange', image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=200&h=200&fit=crop', meaning: 'Orange' },
        { word: 'Oeil', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop', meaning: 'Eye' }
    ]},
    { letter: 'P', name: 'P', examples: [
        { word: 'Pomme', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200&h=200&fit=crop', meaning: 'Apple' },
        { word: 'Poisson', image: 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=200&h=200&fit=crop', meaning: 'Fish' },
        { word: 'Papa', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop', meaning: 'Father' }
    ]},
    { letter: 'Q', name: 'Q', examples: [
        { word: 'Quatre', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=200&h=200&fit=crop', meaning: 'Four' },
        { word: 'Queue', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&h=200&fit=crop', meaning: 'Tail' },
        { word: 'Quiche', image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=200&h=200&fit=crop', meaning: 'Quiche' }
    ]},
    { letter: 'R', name: 'R', examples: [
        { word: 'Rat', image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=200&h=200&fit=crop', meaning: 'Rat' },
        { word: 'Rivière', image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=200&h=200&fit=crop', meaning: 'River' },
        { word: 'Rose', image: 'https://images.unsplash.com/photo-1490750967868-88aa4446a27f?w=200&h=200&fit=crop', meaning: 'Rose' }
    ]},
    { letter: 'S', name: 'S', examples: [
        { word: 'Soleil', image: 'https://images.unsplash.com/photo-1614730341194-75c607400070?w=200&h=200&fit=crop', meaning: 'Sun' },
        { word: 'Serpent', image: 'https://images.unsplash.com/photo-1531386813183-131f6a4788d7?w=200&h=200&fit=crop', meaning: 'Snake' },
        { word: 'Souris', image: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=200&h=200&fit=crop', meaning: 'Mouse' }
    ]},
    { letter: 'T', name: 'T', examples: [
        { word: 'Tigre', image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=200&h=200&fit=crop', meaning: 'Tiger' },
        { word: 'Train', image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=200&h=200&fit=crop', meaning: 'Train' },
        { word: 'Tomate', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=200&h=200&fit=crop', meaning: 'Tomato' }
    ]},
    { letter: 'U', name: 'U', examples: [
        { word: 'Uniforme', image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=200&h=200&fit=crop', meaning: 'Uniform' },
        { word: 'Ustensile', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop', meaning: 'Utensil' },
        { word: 'Univers', image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=200&h=200&fit=crop', meaning: 'Universe' }
    ]},
    { letter: 'V', name: 'V', examples: [
        { word: 'Voiture', image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=200&h=200&fit=crop', meaning: 'Car' },
        { word: 'Vache', image: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=200&h=200&fit=crop', meaning: 'Cow' },
        { word: 'Violet', image: 'https://images.unsplash.com/photo-1490750967868-88aa4446a27f?w=200&h=200&fit=crop', meaning: 'Violet' }
    ]},
    { letter: 'W', name: 'W', examples: [
        { word: 'Wagon', image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=200&h=200&fit=crop', meaning: 'Wagon' },
        { word: 'Web', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=200&h=200&fit=crop', meaning: 'Web' },
        { word: 'Wok', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200&h=200&fit=crop', meaning: 'Wok' }
    ]},
    { letter: 'X', name: 'X', examples: [
        { word: 'Xylophone', image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop', meaning: 'Xylophone' },
        { word: 'Xénope', image: 'https://images.unsplash.com/photo-1559253664-ca249d4608c6?w=200&h=200&fit=crop', meaning: 'Xenopus' },
        { word: 'Xérès', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=200&h=200&fit=crop', meaning: 'Sherry' }
    ]},
    { letter: 'Y', name: 'Y', examples: [
        { word: 'Yacht', image: 'https://images.unsplash.com/photo-1567899378494-47b22e2f8d6a?w=200&h=200&fit=crop', meaning: 'Yacht' },
        { word: 'Yoyo', image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=200&h=200&fit=crop', meaning: 'Yoyo' },
        { word: 'Yak', image: 'https://images.unsplash.com/photo-1484557985045-edf25e08da73?w=200&h=200&fit=crop', meaning: 'Yak' }
    ]},
    { letter: 'Z', name: 'Z', examples: [
        { word: 'Zèbre', image: 'https://images.unsplash.com/photo-1501706362039-c06b2d715385?w=200&h=200&fit=crop', meaning: 'Zebra' },
        { word: 'Zoo', image: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?w=200&h=200&fit=crop', meaning: 'Zoo' },
        { word: 'Zéro', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=200&h=200&fit=crop', meaning: 'Zero' }
    ]}
];

// ===== STATE =====
let currentLanguage = 'ar';
let currentMode = 'learn';
let currentLetterIndex = 0;
let currentLetters = arabicLetters;
let score = 0;
let testType = 'voice';
let recognition = null;
let isSpeaking = false;

// ===== TRANSLATIONS =====
const translations = {
    ar: {
        modeTitle: 'اختار طريقة التعلم',
        learnText: 'تعلم الحروف',
        testText: 'اختبر نفسك',
        learnTitle: 'تعلم الحروف',
        testTitle: 'اختبر نفسك',
        testQuestion: 'ما اسم هذا الحرف؟',
        speakBtn: '🔊 استمع للحرف',
        voiceTest: '🎤 اضغط ونطق الحرف',
        writePlaceholder: 'اكتب الحرف هنا...',
        checkBtn: '✅ تحقق',
        prevBtn: '⬅ السابق',
        nextBtn: 'التالي ➡',
        nextQuestion: 'سؤال آخر ➡',
        backBtn: '⬅ رجوع',
        voice: 'صوتي',
        write: 'كتابة',
        choice: 'اختيار',
        correct: '✨ أحسنت! إجابة صحيحة!',
        wrong: '❌ حاول مرة أخرى!',
        listening: '👂 أنا أستمع... نطق الحرف',
        heard: '👂 سمعت: '
    },
    fr: {
        modeTitle: 'Choisis le mode',
        learnText: 'Apprendre les lettres',
        testText: 'Teste-toi',
        learnTitle: 'Apprendre les lettres',
        testTitle: 'Teste-toi',
        testQuestion: 'Quelle est le nom de cette lettre?',
        speakBtn: '🔊 Écoute la lettre',
        voiceTest: '🎤 Appuie et prononce la lettre',
        writePlaceholder: 'Écris la lettre ici...',
        checkBtn: '✅ Vérifier',
        prevBtn: '⬅ Précédent',
        nextBtn: 'Suivant ➡',
        nextQuestion: 'Question suivante ➡',
        backBtn: '⬅ Retour',
        voice: 'Voix',
        write: 'Écriture',
        choice: 'Choix',
        correct: '✨ Bravo! Bonne réponse!',
        wrong: '❌ Essaie encore!',
        listening: '👂 J'écoute... Prononce la lettre',
        heard: '👂 J'ai entendu: '
    }
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    createStars();
    initSpeechRecognition();
});

function createStars() {
    const starsContainer = document.getElementById('stars');
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.width = Math.random() * 4 + 2 + 'px';
        star.style.height = star.style.width;
        starsContainer.appendChild(star);
    }
}

function initSpeechRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript.trim();
            document.getElementById('voiceResult').textContent = translations[currentLanguage].heard + transcript;
            checkVoiceAnswer(transcript);
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            document.getElementById('voiceResult').textContent = '❌ Error: ' + event.error;
            document.getElementById('voiceTestBtn').classList.remove('listening');
            document.getElementById('voiceTestBtn').textContent = translations[currentLanguage].voiceTest;
        };

        recognition.onend = () => {
            document.getElementById('voiceTestBtn').classList.remove('listening');
            document.getElementById('voiceTestBtn').textContent = translations[currentLanguage].voiceTest;
        };
    }
}

// ===== NAVIGATION =====
function selectLanguage(lang) {
    currentLanguage = lang;
    currentLetters = lang === 'ar' ? arabicLetters : frenchLetters;

    // Update mode screen text
    document.getElementById('modeTitle').textContent = translations[lang].modeTitle;
    document.getElementById('learnText').textContent = translations[lang].learnText;
    document.getElementById('testText').textContent = translations[lang].testText;

    // Update test screen text
    document.getElementById('testTitle').textContent = translations[lang].testTitle;
    document.getElementById('testQuestion').textContent = translations[lang].testQuestion;
    document.getElementById('voiceBtnTest').textContent = translations[lang].voice;
    document.getElementById('writeBtnTest').textContent = translations[lang].write;
    document.getElementById('choiceBtnTest').textContent = translations[lang].choice;
    document.getElementById('writeInput').placeholder = translations[lang].writePlaceholder;

    // Hide welcome, show mode
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('modeScreen').style.display = 'flex';

    // Set RTL for Arabic, LTR for French
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

function selectMode(mode) {
    currentMode = mode;
    currentLetterIndex = 0;
    score = 0;

    document.getElementById('modeScreen').style.display = 'none';

    if (mode === 'learn') {
        document.getElementById('learnScreen').style.display = 'flex';
        document.getElementById('learnTitle').textContent = translations[currentLanguage].learnTitle;
        updateLearnScreen();
    } else {
        document.getElementById('testScreen').style.display = 'flex';
        document.getElementById('scoreDisplay').textContent = '⭐ ' + score;
        updateTestScreen();
    }
}

function goBack() {
    // Stop any ongoing speech
    window.speechSynthesis.cancel();
    if (recognition) recognition.stop();

    document.getElementById('learnScreen').style.display = 'none';
    document.getElementById('testScreen').style.display = 'none';
    document.getElementById('modeScreen').style.display = 'none';
    document.getElementById('welcomeScreen').style.display = 'flex';

    // Reset test result
    document.getElementById('testResult').innerHTML = '';
    document.getElementById('voiceResult').textContent = '';
    document.getElementById('writeInput').value = '';
}

// ===== LEARN MODE =====
function updateLearnScreen() {
    const letter = currentLetters[currentLetterIndex];

    document.getElementById('letterDisplay').textContent = letter.letter;
    document.getElementById('letterName').textContent = letter.name;
    document.getElementById('speakBtn').textContent = translations[currentLanguage].speakBtn;

    // Update progress
    const progress = ((currentLetterIndex + 1) / currentLetters.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = (currentLetterIndex + 1) + ' / ' + currentLetters.length;

    // Update examples
    const examplesContainer = document.getElementById('examplesContainer');
    examplesContainer.innerHTML = '';

    letter.examples.forEach((example, index) => {
        const card = document.createElement('div');
        card.className = 'example-card';
        card.onclick = () => speakExample(example.word, index);

        card.innerHTML = `
            <img src="${example.image}" alt="${example.word}" class="example-img" loading="lazy">
            <div>
                <div class="example-text">${example.word}</div>
                <div class="example-word">${example.meaning}</div>
            </div>
        `;

        examplesContainer.appendChild(card);
    });

    // Update nav buttons
    document.getElementById('prevBtn').disabled = currentLetterIndex === 0;
    document.getElementById('nextBtn').disabled = currentLetterIndex === currentLetters.length - 1;

    // Auto-speak after a short delay
    setTimeout(() => speakCurrentLetter(), 500);
}

function speakCurrentLetter() {
    if (isSpeaking) return;

    const letter = currentLetters[currentLetterIndex];
    const btn = document.getElementById('speakBtn');
    btn.classList.add('speaking');
    isSpeaking = true;

    // Speak letter name
    speakText(letter.name, currentLanguage, () => {
        // Then speak examples with delay
        let delay = 500;
        letter.examples.forEach((example, index) => {
            setTimeout(() => {
                speakText(example.word, currentLanguage, null, 0.8);
                // Highlight the card
                const cards = document.querySelectorAll('.example-card');
                if (cards[index]) {
                    cards[index].style.transform = 'scale(1.05)';
                    cards[index].style.background = '#fff3cd';
                    setTimeout(() => {
                        cards[index].style.transform = '';
                        cards[index].style.background = '';
                    }, 1000);
                }
            }, delay);
            delay += 1500;
        });

        setTimeout(() => {
            btn.classList.remove('speaking');
            isSpeaking = false;
        }, delay);
    });
}

function speakExample(word, index) {
    speakText(word, currentLanguage);
    const cards = document.querySelectorAll('.example-card');
    if (cards[index]) {
        cards[index].style.transform = 'scale(1.05)';
        setTimeout(() => {
            cards[index].style.transform = '';
        }, 300);
    }
}

function speakText(text, lang, callback = null, rate = 0.9) {
    if (!window.speechSynthesis) {
        console.warn('Speech synthesis not supported');
        if (callback) callback();
        return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'ar' ? 'ar-SA' : 'fr-FR';
    utterance.rate = rate;
    utterance.pitch = 1.1;

    // Try to find a good voice
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.includes(lang === 'ar' ? 'ar' : 'fr'));
    if (voice) utterance.voice = voice;

    utterance.onend = () => {
        if (callback) callback();
    };

    window.speechSynthesis.speak(utterance);
}

function prevLetter() {
    if (currentLetterIndex > 0) {
        currentLetterIndex--;
        updateLearnScreen();
    }
}

function nextLetter() {
    if (currentLetterIndex < currentLetters.length - 1) {
        currentLetterIndex++;
        updateLearnScreen();
    }
}

// ===== TEST MODE =====
function selectTestType(type) {
    testType = type;

    // Update buttons
    document.querySelectorAll('.test-type-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(type + 'BtnTest').classList.add('active');

    // Show/hide sections
    document.getElementById('voiceTestSection').classList.toggle('hidden', type !== 'voice');
    document.getElementById('writeTestSection').classList.toggle('hidden', type !== 'write');
    document.getElementById('choiceTestSection').classList.toggle('hidden', type !== 'choice');

    // Clear previous result
    document.getElementById('testResult').innerHTML = '';
    document.getElementById('voiceResult').textContent = '';
    document.getElementById('writeInput').value = '';

    if (type === 'choice') {
        generateChoiceOptions();
    }
}

function updateTestScreen() {
    const letter = currentLetters[currentLetterIndex];
    document.getElementById('testLetter').textContent = letter.letter;
    document.getElementById('testQuestion').textContent = translations[currentLanguage].testQuestion;
    document.getElementById('scoreDisplay').textContent = '⭐ ' + score;

    // Reset test UI
    document.getElementById('testResult').innerHTML = '';
    document.getElementById('voiceResult').textContent = '';
    document.getElementById('writeInput').value = '';

    // Auto-speak the question
    setTimeout(() => {
        speakText(translations[currentLanguage].testQuestion + ' ' + letter.letter, currentLanguage);
    }, 500);

    if (testType === 'choice') {
        generateChoiceOptions();
    }
}

function generateChoiceOptions() {
    const letter = currentLetters[currentLetterIndex];
    const options = [letter.name];

    // Add 3 wrong options
    while (options.length < 4) {
        const randomIndex = Math.floor(Math.random() * currentLetters.length);
        const randomName = currentLetters[randomIndex].name;
        if (!options.includes(randomName) && randomName !== letter.name) {
            options.push(randomName);
        }
    }

    // Shuffle
    options.sort(() => Math.random() - 0.5);

    const container = document.getElementById('testOptions');
    container.innerHTML = '';

    options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'test-option';
        btn.textContent = option;
        btn.onclick = () => checkChoiceAnswer(option, btn);
        container.appendChild(btn);
    });
}

function checkChoiceAnswer(selected, btn) {
    const letter = currentLetters[currentLetterIndex];
    const isCorrect = selected === letter.name;

    if (isCorrect) {
        btn.classList.add('correct');
        showResult(true);
        createConfetti();
        score += 10;
    } else {
        btn.classList.add('wrong');
        showResult(false);
        // Show correct answer
        document.querySelectorAll('.test-option').forEach(opt => {
            if (opt.textContent === letter.name) {
                opt.classList.add('correct');
            }
        });
    }

    document.getElementById('scoreDisplay').textContent = '⭐ ' + score;

    // Disable all buttons
    document.querySelectorAll('.test-option').forEach(opt => opt.disabled = true);
}

function startVoiceTest() {
    if (!recognition) {
        alert('Speech recognition not supported in this browser. Please use Chrome or Edge.');
        return;
    }

    const btn = document.getElementById('voiceTestBtn');
    btn.classList.add('listening');
    btn.textContent = translations[currentLanguage].listening;
    document.getElementById('voiceResult').textContent = '';

    recognition.lang = currentLanguage === 'ar' ? 'ar-SA' : 'fr-FR';
    recognition.start();
}

function checkVoiceAnswer(transcript) {
    const letter = currentLetters[currentLetterIndex];

    // Check if the transcript contains the letter name or the letter itself
    const isCorrect = transcript.toLowerCase().includes(letter.name.toLowerCase()) || 
                      transcript.includes(letter.letter);

    if (isCorrect) {
        showResult(true);
        createConfetti();
        score += 15;
        speakText(translations[currentLanguage].correct, currentLanguage);
    } else {
        showResult(false);
        speakText(translations[currentLanguage].wrong + ' ' + translations[currentLanguage].testQuestion + ' ' + letter.name, currentLanguage);
    }

    document.getElementById('scoreDisplay').textContent = '⭐ ' + score;
}

function checkWrittenAnswer() {
    const input = document.getElementById('writeInput').value.trim();
    const letter = currentLetters[currentLetterIndex];

    if (!input) return;

    const isCorrect = input === letter.letter || input === letter.name;

    if (isCorrect) {
        showResult(true);
        createConfetti();
        score += 20;
        speakText(translations[currentLanguage].correct, currentLanguage);
    } else {
        showResult(false);
        speakText(translations[currentLanguage].wrong + ' ' + letter.name, currentLanguage);
    }

    document.getElementById('scoreDisplay').textContent = '⭐ ' + score;
}

function showResult(isCorrect) {
    const resultDiv = document.getElementById('testResult');
    resultDiv.innerHTML = '';

    const msg = document.createElement('div');
    msg.className = 'result-message ' + (isCorrect ? 'success' : 'fail');
    msg.textContent = isCorrect ? translations[currentLanguage].correct : translations[currentLanguage].wrong;
    resultDiv.appendChild(msg);
}

function nextTestQuestion() {
    // Pick random letter
    currentLetterIndex = Math.floor(Math.random() * currentLetters.length);
    updateTestScreen();
}

// ===== CONFETTI =====
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6c5ce7', '#00b894'];

    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = Math.random() * 10 + 5 + 'px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.animationDuration = Math.random() * 2 + 2 + 's';
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 4000);
    }
}

// ===== KEYBOARD SUPPORT =====
document.addEventListener('keydown', (e) => {
    if (document.getElementById('learnScreen').style.display === 'flex') {
        if (e.key === 'ArrowLeft') prevLetter();
        if (e.key === 'ArrowRight') nextLetter();
        if (e.key === ' ') {
            e.preventDefault();
            speakCurrentLetter();
        }
    }

    if (document.getElementById('testScreen').style.display === 'flex') {
        if (e.key === 'Enter' && testType === 'write') {
            checkWrittenAnswer();
        }
    }
});

// Pre-load voices
window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
};