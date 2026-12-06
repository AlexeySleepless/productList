import type { IProduct } from '../model/types';

const STORAGE_KEY = 'products';
const STORAGE_VERSION = 1;

interface StoredProducts {
    version: number;
    products: IProduct[];
}

const seedProducts: IProduct[] = [
    {
        id: 1,
        label: 'Молоко',
        isChecked: false,
        important: true,
        favorite: false,
        type: 'кисломолочка',
    },
    {
        id: 2,
        label: 'Сахар',
        isChecked: false,
        important: false,
        favorite: false,
        type: 'бакалея',
    },
    {
        id: 3,
        label: 'Бананы',
        isChecked: true,
        important: false,
        favorite: false,
        type: 'фрукты',
    },
    {
        id: 4,
        label: 'Йогурт',
        isChecked: true,
        important: true,
        favorite: true,
        type: 'кисломолочка',
    },
    {
        id: 5,
        label: 'сыр-косичка',
        isChecked: true,
        important: false,
        favorite: true,
        type: 'кисломолочка',
    },
    {
        id: 6,
        label: 'Курица',
        isChecked: false,
        important: true,
        favorite: false,
        type: 'мясо',
    },
    {
        id: 7,
        label: 'Помидоры',
        isChecked: true,
        important: false,
        favorite: true,
        type: 'овощи',
    },
    {
        id: 8,
        label: 'Хлеб',
        isChecked: false,
        important: true,
        favorite: false,
        type: 'хлебобулочные',
    },
    {
        id: 9,
        label: 'Кофе',
        isChecked: true,
        important: true,
        favorite: true,
        type: 'напитки',
    },
    {
        id: 10,
        label: 'Шоколад',
        isChecked: false,
        important: false,
        favorite: true,
        type: 'кондитерские изделия',
    },
    {
        id: 11,
        label: 'Гречка',
        isChecked: true,
        important: true,
        favorite: false,
        type: 'крупы',
    },
    {
        id: 12,
        label: 'Сельдь',
        isChecked: false,
        important: false,
        favorite: false,
        type: 'рыба',
    },
    {
        id: 13,
        label: 'Мороженое',
        isChecked: true,
        important: false,
        favorite: true,
        type: 'замороженные продукты',
    },
    {
        id: 14,
        label: 'Перец',
        isChecked: false,
        important: true,
        favorite: false,
        type: 'специи',
    },
    {
        id: 15,
        label: 'Тушенка',
        isChecked: true,
        important: true,
        favorite: false,
        type: 'консервы',
    },
];

function readProducts(): IProduct[] {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (raw === null) {
        writeProducts(seedProducts);
        return [...seedProducts];
    }

    try {
        const document = JSON.parse(raw) as Partial<StoredProducts>;
        if (
            document.version !== STORAGE_VERSION ||
            !Array.isArray(document.products)
        ) {
            return [...seedProducts];
        }
        return document.products;
    } catch {
        return [...seedProducts];
    }
}

function writeProducts(products: IProduct[]): void {
    const document: StoredProducts = {
        version: STORAGE_VERSION,
        products,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(document));
}

const wait = (ms: number): Promise<void> =>
    new Promise(resolve => {
        setTimeout(resolve, ms);
    });

export async function getProducts(): Promise<IProduct[]> {
    await wait(1000);
    return readProducts();
}

export async function updateProduct(data: IProduct): Promise<void> {
    await wait(2000);
    const products = readProducts();
    const index = products.findIndex(product => product.id === data.id);
    if (index === -1) {
        return;
    }
    products[index] = data;
    writeProducts(products);
}

export async function deleteProduct(id: number): Promise<void> {
    await wait(2000);
    const products = readProducts();
    const next = products.filter(product => product.id !== id);
    if (next.length === products.length) {
        return;
    }
    writeProducts(next);
}

export async function createProduct(data: IProduct): Promise<void> {
    await wait(2000);
    const products = readProducts();
    products.push(data);
    writeProducts(products);
}
