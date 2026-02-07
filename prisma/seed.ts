import { PrismaClient } from '@prisma/client';
import {hashSync} from "bcryptjs";

const prisma = new PrismaClient();

async function seed() {
    console.log('Start seeding...');

    const newUsers = await prisma.user.createMany({
        data: [
            {
                fullName : "Lincol Shmincoln",
                email: "smincoln@.com",
                emailVerified: new Date(),
                password: hashSync("Artemass39916080!", 10),
                createdAt: new Date(),
                role: "USER",
            },
            {
                fullName: "Sanych Shmanych",
                email: "artemass2@gmail.com",
                emailVerified: new Date(),
                password: hashSync("Artemass39916080!", 10),
                createdAt: new Date(),
                role: "ADMIN",
            }
        ]
    });
    console.log(newUsers);

    // Create Categories
    const productGroupJewelry = await prisma.productGroup.create({
        data: { name: 'jewelry' },
    });

    const productGroupAccessories = await prisma.productGroup.create({
        data: { name: 'accessories' },
    });

    console.log('Product Groups created:', { productGroupJewelry, productGroupAccessories });

    const categoryRings = await prisma.category.create({
        data: {
            name: 'rings',
            groupId: productGroupJewelry.id
        }
    });

    const categoryNecklaces = await prisma.category.create({
        data: {
            name: 'necklaces',
            groupId: productGroupJewelry.id
        }
    });

    const categoryEarrings = await prisma.category.create({
        data: {
            name: 'earrings',
            groupId: productGroupJewelry.id
        }
    });

    const categoryBracelets = await prisma.category.create({
        data: {
            name: 'bracelets',
            groupId: productGroupJewelry.id
        }
    });

    const categoryBags = await prisma.category.create({
        data: {
            name: 'bags',
            groupId: productGroupAccessories.id
        }
    });

    const categoryBrooches = await prisma.category.create({
        data: {
            name: 'brooches',
            groupId: productGroupAccessories.id
        }
    });

    console.log("Categories created:", categoryRings, categoryEarrings, categoryBracelets, categoryNecklaces, categoryBags, categoryBrooches);

    const collectionSpring = await prisma.collection.create({
        data: { name: 'spring-2025'}
    });

    const collectionSummer = await prisma.collection.create({
        data: { name: 'summer-2025'}
    });

    const collectionAutumn = await prisma.collection.create({
        data: { name: 'autumn-2025'}
    });

    console.log("Collection created:", collectionSpring, collectionSummer, collectionAutumn);


    const coupons = await prisma.coupon.createMany({
        data: [
            {
                code: "w45g90",
                discount: 0.1
            },
            {
                code: "op0b12",
                discount: 0.1
            },
            {
                code: "mm65l1",
                discount: 0.1
            },
            {
                code: "0ol12c",
                discount: 0.15
            },
            {
                code: "45mil3",
                discount: 0.15
            },
            {
                code: "b123lm",
                discount: 0.15
            },
            {
                code: "ik45mb",
                discount: 0.2
            },
            {
                code: "85b32k",
                discount: 0.2
            },
            {
                code: "00l23n",
                discount: 0.2
            },
        ]
    });

    console.log("Coupons created", coupons);




    const necklace_1 = await prisma.product.create({
        data: {
            name: "New Necklace",
            slug: "new-necklace",
            metaTitle: "Necklace",
            metaDescription: "Necklace made from japanese miyuki beads. High quality handmade jewelry",
            image: "/necklaces-1.png",
            backgroundImage: "/bg-necklaces-1.png",
            groupId: productGroupJewelry.id,
            collectionId: collectionSpring.id,
            categoryId: categoryNecklaces.id,
            images: {
                create: [
                    {
                        url: "/necklaces-1.png",
                        alt: "necklace-1"
                    },
                    {
                        url: "/bg-necklaces-1.png",
                        alt: "bg-necklace-1"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 2500,
                        salePrice: 2000,
                        description: "Necklace made from japanese miyuki beads. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 30 }, create: { value: 30 } } } },
                                { size: { connectOrCreate: { where: { value: 34 }, create: { value: 34 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "black" }, create: { name: "black" } } } },
                                { color: { connectOrCreate: { where: { name: "gold" }, create: { name: "gold" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "miyuki beads" }, create: { name: "miyuki beads" } } } },
                            ]
                        }

                    }
                ]
            }
        }
    });

    const necklace_2 = await prisma.product.create({
        data: {
            name: "New Necklace-2",
            slug: "new-necklace-2",
            metaTitle: "Necklace",
            metaDescription: "Necklace made from japanese miyuki beads. High quality handmade jewelry",
            image: "/necklaces-2.png",
            backgroundImage: "/bg-necklaces-2.png",
            groupId: productGroupJewelry.id,
            collectionId: collectionSpring.id,
            categoryId: categoryNecklaces.id,
            images: {
                create: [
                    {
                        url: "/necklaces-2.png",
                        alt: "necklace-2"
                    },
                    {
                        url: "/bg-necklaces-2.png",
                        alt: "bg-necklace-2"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 2250,
                        salePrice: 1850,
                        description: "Necklace made from japanese miyuki beads. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 30 }, create: { value: 30 } } } },
                                { size: { connectOrCreate: { where: { value: 36 }, create: { value: 36 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "purple" }, create: { name: "purple" } } } },
                                { color: { connectOrCreate: { where: { name: "blue" }, create: { name: "blue" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "miyuki beads" }, create: { name: "miyuki beads" } } } },
                            ]
                        }

                    }
                ]
            }
        }
    });

    const necklace_3 = await prisma.product.create({
        data: {
            name: "New Necklace-3",
            slug: "new-necklace-3",
            metaTitle: "Necklace",
            metaDescription: "Necklace made from pearls. High quality handmade jewelry",
            image: "/necklaces-3.png",
            backgroundImage: "/bg-necklaces-3.png",
            groupId: productGroupJewelry.id,
            collectionId: collectionSpring.id,
            categoryId: categoryNecklaces.id,
            images: {
                create: [
                    {
                        url: "/necklaces-3.png",
                        alt: "necklace-3"
                    },
                    {
                        url: "/bg-necklaces-3.png",
                        alt: "bg-necklace-3"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 3200,
                        salePrice: 2750,
                        description: "Necklace made from pearls. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 28 }, create: { value: 28 } } } },
                                { size: { connectOrCreate: { where: { value: 34 }, create: { value: 34 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "white" }, create: { name: "white" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "river pearls" }, create: { name: "river pearls" } } } },
                            ]
                        }

                    }
                ]
            }
        }
    });

    const necklace_4 = await prisma.product.create({
        data: {
            name: "New Necklace-4",
            slug: "new-necklace-4",
            metaTitle: "Necklace",
            metaDescription: "Necklace made from japanese miyuki beads. High quality handmade jewelry",
            image: "/necklaces-4.png",
            backgroundImage: "/bg-necklaces-4.png",
            groupId: productGroupJewelry.id,
            collectionId: collectionSpring.id,
            categoryId: categoryNecklaces.id,
            images: {
                create: [
                    {
                        url: "/necklaces-4.png",
                        alt: "necklace-4"
                    },
                    {
                        url: "/bg-necklaces-4.png",
                        alt: "bg-necklace-4"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 2800,
                        salePrice: 2250,
                        description: "Necklace made from japanese miyuki beads. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 32 }, create: { value: 32 } } } },
                                { size: { connectOrCreate: { where: { value: 36 }, create: { value: 36 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "silver" }, create: { name: "silver" } } } },
                                { color: { connectOrCreate: { where: { name: "gold" }, create: { name: "gold" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "miyuki beads" }, create: { name: "miyuki beads" } } } },
                            ]
                        }

                    }
                ]
            }
        }
    });

    const necklace_5 = await prisma.product.create({
        data: {
            name: "New Necklace-5",
            slug: "new-necklace-5",
            metaTitle: "Necklace",
            metaDescription: "Necklace made from pearls. High quality handmade jewelry",
            image: "/necklaces-5.png",
            backgroundImage: "/bg-necklaces-5.png",
            groupId: productGroupJewelry.id,
            collectionId: collectionSpring.id,
            categoryId: categoryNecklaces.id,
            images: {
                create: [
                    {
                        url: "/necklaces-5.png",
                        alt: "necklace-5"
                    },
                    {
                        url: "/bg-necklaces-5.png",
                        alt: "bg-necklace-5"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 3000,
                        salePrice: 2775,
                        description: "Necklace made from river pearls. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 28 }, create: { value: 28 } } } },
                                { size: { connectOrCreate: { where: { value: 34 }, create: { value: 34 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "white" }, create: { name: "white" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "miyuki beads" }, create: { name: "miyuki beads" } } } },
                            ]
                        }

                    }
                ]
            }
        }
    });

    console.log("Created necklaces:", necklace_1, necklace_2, necklace_3, necklace_4, necklace_5);

    const earring_1 = await prisma.product.create({
        data: {
            name: "New Earrings",
            slug: "new-earrings",
            metaTitle: "Earrings",
            metaDescription: "Earrings made from river pearls. High quality handmade jewelry",
            image: "/earrings-1.png",
            backgroundImage: "/bg-earrings-1.png",
            groupId: productGroupJewelry.id,
            collectionId: collectionSpring.id,
            categoryId: categoryEarrings.id,
            images: {
                create: [
                    {
                        url: "/earrings-1.png",
                        alt: "earrings-1"
                    },
                    {
                        url: "/bg-earrings-1.png",
                        alt: "bg-earrings-1"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 1950,
                        salePrice: 1725,
                        description: "Earrings made from river pearls. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 4 }, create: { value: 4 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "white" }, create: { name: "white" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "river pearls" }, create: { name: "river pearls" } } } },
                            ]
                        }

                    }
                ]
            }
        }
    });

    const earring_2 = await prisma.product.create({
        data: {
            name: "New Earrings-2",
            slug: "new-earrings-2",
            metaTitle: "Earrings",
            metaDescription: "Earrings made from miyuki beads. High quality handmade jewelry",
            image: "/earrings-2.png",
            backgroundImage: "/bg-earrings-2.png",
            groupId: productGroupJewelry.id,
            collectionId: collectionSpring.id,
            categoryId: categoryEarrings.id,
            images: {
                create: [
                    {
                        url: "/earrings-2.png",
                        alt: "earrings-2"
                    },
                    {
                        url: "/bg-earrings-2.png",
                        alt: "bg-earrings-2"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 1800,
                        salePrice: 1550,
                        description: "Earrings made from miyuki beads. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 2 }, create: { value: 2 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "green" }, create: { name: "green" } } } },
                                { color: { connectOrCreate: { where: { name: "silver" }, create: { name: "silver" } } } },
                                { color: { connectOrCreate: { where: { name: "gold" }, create: { name: "gold" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "miyuki beads" }, create: { name: "miyuki beads" } } } },
                            ]
                        }
                    }
                ]
            }
        }
    });

    const earring_3 = await prisma.product.create({
        data: {
            name: "New Earrings-3",
            slug: "new-earrings-3",
            metaTitle: "Earrings",
            metaDescription: "Earrings made from miyuki beads. High quality handmade jewelry",
            image: "/earrings-3.png",
            backgroundImage: "/bg-earrings-3.png",
            groupId: productGroupJewelry.id,
            collectionId: collectionSpring.id,
            categoryId: categoryEarrings.id,
            images: {
                create: [
                    {
                        url: "/earrings-3.png",
                        alt: "earrings-3"
                    },
                    {
                        url: "/bg-earrings-3.png",
                        alt: "bg-earrings-3"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 1700,
                        salePrice: 1575,
                        description: "Earrings made from japanese miyuki beads. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 2 }, create: { value: 2 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "gold" }, create: { name: "gold" } } } },
                                { color: { connectOrCreate: { where: { name: "silver" }, create: { name: "silver" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "miyuki beads" }, create: { name: "miyuki beads" } } } },
                            ]
                        }
                    }
                ]
            }
        }
    });

    const earring_4 = await prisma.product.create({
        data: {
            name: "New Earrings-4",
            slug: "new-earrings-4",
            metaTitle: "Earrings",
            metaDescription: "Earrings made from miyuki beads. High quality handmade jewelry",
            image: "/earrings-4.png",
            backgroundImage: "/bg-earrings-4.png",
            groupId: productGroupJewelry.id,
            collectionId: collectionSpring.id,
            categoryId: categoryEarrings.id,
            images: {
                create: [
                    {
                        url: "/earrings-4.png",
                        alt: "earrings-4"
                    },
                    {
                        url: "/bg-earrings-4.png",
                        alt: "bg-earrings-4"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 1950,
                        salePrice: 1800,
                        description: "Earrings made from japanese miyuki beads. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 2 }, create: { value: 2 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "gold" }, create: { name: "gold" } } } },
                                { color: { connectOrCreate: { where: { name: "silver" }, create: { name: "silver" } } } },
                                { color: { connectOrCreate: { where: { name: "black" }, create: { name: "black" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "miyuki beads" }, create: { name: "miyuki beads" } } } },
                            ]
                        }
                    }
                ]
            }
        }
    });

    const earring_5 = await prisma.product.create({
        data: {
            name: "New Earrings-5",
            slug: "new-earrings-5",
            metaTitle: "Earrings",
            metaDescription: "Earrings made from miyuki beads. High quality handmade jewelry",
            image: "/earrings-5.png",
            backgroundImage: "/bg-earrings-5.png",
            groupId: productGroupJewelry.id,
            collectionId: collectionSpring.id,
            categoryId: categoryEarrings.id,
            images: {
                create: [
                    {
                        url: "/earrings-5.png",
                        alt: "earrings-5"
                    },
                    {
                        url: "/bg-earrings-5.png",
                        alt: "bg-earrings-5"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 1990,
                        salePrice: 1775,
                        description: "Earrings made from japanese miyuki beads. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 5 }, create: { value: 5 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "bronze" }, create: { name: "bronze" } } } },
                                { color: { connectOrCreate: { where: { name: "silver" }, create: { name: "silver" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "miyuki beads" }, create: { name: "miyuki beads" } } } },
                                { material: { connectOrCreate: { where: { name: "brass" }, create: { name: "brass" } } } },
                            ]
                        }
                    }
                ]
            }
        }
    });

    console.log("Earrings created:", earring_1, earring_2, earring_3, earring_4, earring_5);

    const bracelet_1 = await prisma.product.create({
        data: {
            name: "New Bracelet",
            slug: "new-bracelet",
            metaTitle: "Bracelets",
            metaDescription: "Bracelets made from miyuki beads. High quality handmade jewelry",
            image: "/bracelet-1.png",
            backgroundImage: "/bg-bracelet-1.png",
            groupId: productGroupJewelry.id,
            collectionId: collectionSummer.id,
            categoryId: categoryBracelets.id,
            images: {
                create: [
                    {
                        url: "/bracelet-1.png",
                        alt: "bracelet-1"
                    },
                    {
                        url: "/bg-bracelet-1.png",
                        alt: "bg-bracelet-1"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 2250,
                        salePrice: 1999,
                        description: "Bracelets made from japanese miyuki beads. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 18 }, create: { value: 18 } } } },
                                { size: { connectOrCreate: { where: { value: 20 }, create: { value: 20 } } } },
                                { size: { connectOrCreate: { where: { value: 22 }, create: { value: 22 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "bronze" }, create: { name: "bronze" } } } },
                                { color: { connectOrCreate: { where: { name: "silver" }, create: { name: "silver" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "miyuki beads" }, create: { name: "miyuki beads" } } } },
                                { material: { connectOrCreate: { where: { name: "brass" }, create: { name: "brass" } } } },
                            ]
                        }
                    }
                ]
            }
        }
    });

    const bracelet_2 = await prisma.product.create({
        data: {
            name: "New Bracelet-2",
            slug: "new-bracelet-2",
            metaTitle: "Bracelets",
            metaDescription: "Bracelets made from miyuki beads and pearls. High quality handmade jewelry",
            image: "/bracelet-2.png",
            backgroundImage: "/bg-bracelet-2.png",
            groupId: productGroupJewelry.id,
            collectionId: collectionSummer.id,
            categoryId: categoryBracelets.id,
            images: {
                create: [
                    {
                        url: "/bracelet-2.png",
                        alt: "bracelet-2"
                    },
                    {
                        url: "/bg-bracelet-2.png",
                        alt: "bg-bracelet-2"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 2300,
                        salePrice: 2150,
                        description: "Bracelets made from japanese miyuki beads and pearls. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 38 }, create: { value: 38 } } } },
                                { size: { connectOrCreate: { where: { value: 40 }, create: { value: 40 } } } },
                                { size: { connectOrCreate: { where: { value: 42 }, create: { value: 42 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "blue" }, create: { name: "blue" } } } },
                                { color: { connectOrCreate: { where: { name: "purple" }, create: { name: "purple" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "miyuki beads" }, create: { name: "miyuki beads" } } } },
                                { material: { connectOrCreate: { where: { name: "river pearls" }, create: { name: "river pearls" } } } },
                            ]
                        }
                    }
                ]
            }
        }
    });

    console.log("Bracelets created:", bracelet_1, bracelet_2);

    const ring_1 = await prisma.product.create({
        data: {
            name: "New Ring",
            slug: "new-ring",
            metaTitle: "Rings",
            metaDescription: "Rings made from miyuki beads and pearls. High quality handmade jewelry",
            image: "/ring-1.png",
            backgroundImage: "/bg_ring-1.png",
            groupId: productGroupJewelry.id,
            collectionId: collectionSummer.id,
            categoryId: categoryRings.id,
            images: {
                create: [
                    {
                        url: "/ring-1.png",
                        alt: "ring-1"
                    },
                    {
                        url: "/bg_ring-1.png",
                        alt: "bg-ring"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 1500,
                        salePrice: 1400,
                        description: "Rings made from japanese miyuki beads and pearls. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 16 }, create: { value: 16 } } } },
                                { size: { connectOrCreate: { where: { value: 17 }, create: { value: 17 } } } },
                                { size: { connectOrCreate: { where: { value: 18 }, create: { value: 18 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "purple" }, create: { name: "purple" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "miyuki beads" }, create: { name: "miyuki beads" } } } },
                                { material: { connectOrCreate: { where: { name: "river pearls" }, create: { name: "river pearls" } } } },
                            ]
                        }
                    }
                ]
            }
        }
    });

    const ring_2 = await prisma.product.create({
        data: {
            name: "New Ring-2",
            slug: "new-ring-2",
            metaTitle: "Rings",
            metaDescription: "Rings made from miyuki beads and pearls. High quality handmade jewelry",
            image: "/ring-2.png",
            backgroundImage: "/bg_ring-2.png",
            groupId: productGroupJewelry.id,
            collectionId: collectionAutumn.id,
            categoryId: categoryRings.id,
            images: {
                create: [
                    {
                        url: "/ring-2.png",
                        alt: "ring-2"
                    },
                    {
                        url: "/bg_ring-2.png",
                        alt: "bg-ring-2"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 1300,
                        salePrice: 1195,
                        description: "Rings made from japanese miyuki beads. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 16 }, create: { value: 16 } } } },
                                { size: { connectOrCreate: { where: { value: 17 }, create: { value: 17 } } } },
                                { size: { connectOrCreate: { where: { value: 18 }, create: { value: 18 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "gold" }, create: { name: "gold" } } } },
                                { color: { connectOrCreate: { where: { name: "silver" }, create: { name: "silver" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "miyuki beads" }, create: { name: "miyuki beads" } } } },
                            ]
                        }
                    }
                ]
            }
        }
    });

    const ring_3 = await prisma.product.create({
        data: {
            name: "New Ring-3",
            slug: "new-ring-3",
            metaTitle: "Rings",
            metaDescription: "Rings made from miyuki beads. High quality handmade jewelry",
            image: "/ring-3.png",
            backgroundImage: "/bg_ring-3.png",
            groupId: productGroupJewelry.id,
            collectionId: collectionSummer.id,
            categoryId: categoryRings.id,
            images: {
                create: [
                    {
                        url: "/ring-3.png",
                        alt: "ring-3"
                    },
                    {
                        url: "/bg_ring-3.png",
                        alt: "bg-ring-3"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 1600,
                        salePrice: 1400,
                        description: "Rings made from japanese miyuki beads. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 16 }, create: { value: 16 } } } },
                                { size: { connectOrCreate: { where: { value: 17 }, create: { value: 17 } } } },
                                { size: { connectOrCreate: { where: { value: 18 }, create: { value: 18 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "gold" }, create: { name: "gold" } } } },
                                { color: { connectOrCreate: { where: { name: "silver" }, create: { name: "silver" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "miyuki beads" }, create: { name: "miyuki beads" } } } },
                            ]
                        }
                    }
                ]
            }
        }
    });

    const ring_4 = await prisma.product.create({
        data: {
            name: "New Ring-4",
            slug: "new-ring-4",
            metaTitle: "Rings",
            metaDescription: "Rings made from miyuki beads. High quality handmade jewelry",
            image: "/ring-4.png",
            backgroundImage: "/bg_ring-4.png",
            groupId: productGroupJewelry.id,
            collectionId: collectionSpring.id,
            categoryId: categoryRings.id,
            images: {
                create: [
                    {
                        url: "/ring-4.png",
                        alt: "ring-4"
                    },
                    {
                        url: "/bg_ring-4.png",
                        alt: "bg-ring-4"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 1600,
                        salePrice: 1450,
                        description: "Rings made from japanese miyuki beads. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 16 }, create: { value: 16 } } } },
                                { size: { connectOrCreate: { where: { value: 17 }, create: { value: 17 } } } },
                                { size: { connectOrCreate: { where: { value: 18 }, create: { value: 18 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "white" }, create: { name: "white" } } } },
                                { color: { connectOrCreate: { where: { name: "black" }, create: { name: "black" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "miyuki beads" }, create: { name: "miyuki beads" } } } },
                            ]
                        }
                    }
                ]
            }
        }
    });

    console.log("Rings created:", ring_1, ring_2, ring_3, ring_4);

    const bag_1 = await prisma.product.create({
        data: {
            name: "New Bag",
            slug: "new-bag",
            metaTitle: "Bags",
            metaDescription: "Bags made from acrylic and crystal beads. High quality handmade jewelry",
            image: "/bag-1.png",
            backgroundImage: "/bg-bag-1.png",
            groupId: productGroupAccessories.id,
            collectionId: collectionAutumn.id,
            categoryId: categoryBags.id,
            images: {
                create: [
                    {
                        url: "/bag-1.png",
                        alt: "bag"
                    },
                    {
                        url: "/bg-bag-1.png",
                        alt: "bg-bag"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 6000,
                        salePrice: 5400,
                        description: "Bags made from acrylic and crystal beads. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 10 }, create: { value: 10 } } } },
                                { size: { connectOrCreate: { where: { value: 20 }, create: { value: 20 } } } },
                                { size: { connectOrCreate: { where: { value: 30 }, create: { value: 30 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "black" }, create: { name: "black" } } } },
                                { color: { connectOrCreate: { where: { name: "silver" }, create: { name: "silver" } } } },
                                { color: { connectOrCreate: { where: { name: "gold" }, create: { name: "gold" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "acrylic beads" }, create: { name: "acrylic beads" } } } },
                            ]
                        }
                    }
                ]
            }
        }
    });

    const bag_2 = await prisma.product.create({
        data: {
            name: "New Bag-2",
            slug: "new-bag-2",
            metaTitle: "Bags",
            metaDescription: "Bags made from acrylic and crystal beads. High quality handmade jewelry",
            image: "/bag-2.png",
            backgroundImage: "/bg-bag-2.png",
            groupId: productGroupAccessories.id,
            collectionId: collectionSummer.id,
            categoryId: categoryBags.id,
            images: {
                create: [
                    {
                        url: "/bag-2.png",
                        alt: "bag-2"
                    },
                    {
                        url: "/bg-bag-2.png",
                        alt: "bg-bag-2"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 5500,
                        salePrice: 5055,
                        description: "Bags made from acrylic beads. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 10 }, create: { value: 10 } } } },
                                { size: { connectOrCreate: { where: { value: 25 }, create: { value: 25 } } } },
                                { size: { connectOrCreate: { where: { value: 40 }, create: { value: 40 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "yellow" }, create: { name: "yellow" } } } },
                                { color: { connectOrCreate: { where: { name: "pink" }, create: { name: "pink" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "acrylic beads" }, create: { name: "acrylic beads" } } } },
                            ]
                        }
                    }
                ]
            }
        }
    });

    const bag_3 = await prisma.product.create({
        data: {
            name: "New Bag-3",
            slug: "new-bag-3",
            metaTitle: "Bags",
            metaDescription: "Bags made from acrylic and crystal beads. High quality handmade jewelry",
            image: "/bag-4.png",
            backgroundImage: "/bg-bag-4.png",
            groupId: productGroupAccessories.id,
            collectionId: collectionSummer.id,
            categoryId: categoryBags.id,
            images: {
                create: [
                    {
                        url: "/bag-4.png",
                        alt: "bag-3"
                    },
                    {
                        url: "/bg-bag-4.png",
                        alt: "bg-bag-3"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 5000,
                        salePrice: 4500,
                        description: "Bags made from acrylic beads. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 10 }, create: { value: 10 } } } },
                                { size: { connectOrCreate: { where: { value: 25 }, create: { value: 25 } } } },
                                { size: { connectOrCreate: { where: { value: 40 }, create: { value: 40 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "orange" }, create: { name: "orange" } } } },
                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "acrylic beads" }, create: { name: "acrylic beads" } } } },
                            ]
                        }
                    }
                ]
            }
        }
    });

    const bag_4 = await prisma.product.create({
        data: {
            name: "New Bag-4",
            slug: "new-bag-4",
            metaTitle: "Bags",
            metaDescription: "Bags made from acrylic and crystal beads. High quality handmade jewelry",
            image: "/bag-5.png",
            backgroundImage: "/bg-bag-5.png",
            groupId: productGroupAccessories.id,
            collectionId: collectionSpring.id,
            categoryId: categoryBags.id,
            images: {
                create: [
                    {
                        url: "/bag-5.png",
                        alt: "bag-4"
                    },
                    {
                        url: "/bg-bag-5.png",
                        alt: "bg-bag-4"
                    }
                ]
            },
            items: {
                create : [
                    {
                        price: 7200,
                        salePrice: 6599,
                        description: "Bags made from acrylic beads. High quality handmade jewelry",
                        sizes: {
                            create: [
                                { size: { connectOrCreate: { where: { value: 10 }, create: { value: 10 } } } },
                                { size: { connectOrCreate: { where: { value: 25 }, create: { value: 25 } } } },
                                { size: { connectOrCreate: { where: { value: 40 }, create: { value: 40 } } } },
                            ],
                        },
                        colors: {
                            create: [
                                { color: { connectOrCreate: { where: { name: "white" }, create: { name: "white" } } } },
                                { color: { connectOrCreate: { where: { name: "pink" }, create: { name: "pink" } } } }

                            ]
                        },
                        materials: {
                            create: [
                                { material: { connectOrCreate: { where: { name: "acrylic beads" }, create: { name: "acrylic beads" } } } },
                            ]
                        }
                    }
                ]
            }
        }
    });

    console.log("Bags created:", bag_1, bag_2, bag_3, bag_4);



    console.log('Seeding finished.');
}

seed()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
