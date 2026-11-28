const TestView = {

    single: (single) => {

        return {
            id: single.id,
            name: single.name,
            material: single.material,
            picture: single.picture,
            grade: single.grade
        };

    }, 

    collection: (tests) => {

        return tests.map(TestView.single);

    }

};

export default TestView;