const ItemView = {

    single: (single) => {

        return {
            id: single.id,
            name: single.name,
            category: single.category,
            picture: single.picture,
            grade: single.grade,
            price: single.price,
        };

    }, 

    collection: (tests) => {

        return tests.map(ItemView.single);

    }

};

export default ItemView;