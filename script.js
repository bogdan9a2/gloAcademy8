'use strict'

const appData = {
    title: '',
    screens: [],
    screenPrice: 0,
    adaptive: true,
    rollback: 10,
    allServicePrices: 0,
    fullPrice: 0,
    servicesPercentPrice: 0,
    services: {},

    start: function () {
        appData.asking();
        appData.addPrices();
        appData.getFullPrice();
        appData.getServicePercentPrices();
        appData.getTitle();

        appData.logger();
    },
    isNumber: function (num) {
        return !isNaN(parseFloat(num)) && isFinite(num);
    },

    isString: function (str) {
        // Проверяем, что пользователь не нажал "Отмена"
        if (str === null) {
            return false;
        }
        // Убираем пробелы в начале и конце
        const trimmedStr = str.trim();
        // Проверяем: строка не пустая И есть хотя бы одна буква
        // [a-zA-Zа-яА-Я] - все буквы английские и русские
        return trimmedStr.length > 0 && /[a-zA-Zа-яА-Я]/.test(trimmedStr);
    },
    asking: function () {

        do {
            appData.title = prompt('Как называется ваш проект?', 'Калькулятор верстки');
        } while (!appData.isString(appData.title));

        for (let i = 0; i < 2; i++) {
            let name = '';
            let price = 0;

            do {
                name = prompt('Какие типы экранов нужно разработать?');
            } while (!appData.isString(name));

            do {
                price = prompt('Сколько будет стоить данная работа?');
            } while (!appData.isNumber(price));

            appData.screens.push({ id: i, name: name, price: +price });

        }

        for (let i = 0; i < 2; i++) {
            let name = '';
            let price = 0;

            do {
                name = prompt('Какой дополнительный тип услуги нужен?');
            } while (!appData.isString(name));

            do {
                price = prompt('Сколько это будет стоить?');
            } while (!appData.isNumber(price));

            appData.services[name] = +price;
        }

        appData.adaptive = confirm('Нужен ли адаптив на сайте?');
    },
    addPrices: function () {
        for (let screen of appData.screens) {
            appData.screenPrice += +screen.price;
        }
        for (let key in appData.services) {
            appData.allServicePrices += appData.services[key];
        }
    },

    getFullPrice: function () {
        appData.fullPrice = +appData.screenPrice + appData.allServicePrices;
    },
    getServicePercentPrices: function () {
        appData.servicesPercentPrice = appData.fullPrice - (appData.fullPrice * (appData.rollback / 100));
    },
    getTitle: function () {
        appData.title = appData.title.trim()[0].toUpperCase() + appData.title.trim().substr(1).toLowerCase();
    },

    getRollbackMessage: function (price) {
        if (price >= 30000) {
            return 'Даем скидку в 10%';
        } else if (price >= 15000 && price < 30000) {
            return 'Даем скидку в 5%';
        } else if (price >= 0 && price < 15000) {
            return 'Скидка не предусмотрена';
        } else {
            return 'Что-то пошло не так';
        }

    },
    logger: function () {
        //console.log('Название проекта: ' + appData.title);
        //console.log('Типы экранов: ' + appData.screens);
        //console.log('Стоимость разработки экранов: ' + appData.screenPrice);
        //console.log('Необходим ли адаптив: ' + appData.adaptive);
        //console.log('Стоимость дополнительных услуг: ' + appData.allServicePrices);
        console.log('Общая стоимость: ' + appData.fullPrice);
        console.log('Стоимость с учетом скидки: ' + appData.servicesPercentPrice);
        console.log(appData.screens);
        //console.log(appData.getRollbackMessage(appData.fullPrice));
    }

}

appData.start();