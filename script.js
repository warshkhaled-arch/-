// 📦 قاعدة بيانات المنتجات (181 منتج بالأسماء والأسعار المحدثة)
const productsData = [
    { code: '101', name: 'معلف ملح 2م', retail: 90, category: 'معالف' },
    { code: '102', name: 'معلف ملح 150م', retail: 70, category: 'معالف' },
    { code: '103', name: 'معلف فايبر صغير', retail: 65, category: 'فايبر' },
    { code: '104', name: 'معلف فايبر دائري', retail: 60, category: 'فايبر' },
    { code: '105', name: 'معلف طيور 2 م', retail: 90, category: 'معالف' },
    { code: '106', name: 'معلف طيور 150م', retail: 70, category: 'معالف' },
    { code: '107', name: 'معلف برميل بلاستيك', retail: 75, category: 'معالف' },
    { code: '108', name: 'معلف 2×50 دائري', retail: 210, category: 'معالف' },
    { code: '109', name: 'معلف 2×30 مربع هرمي', retail: 125, category: 'معالف' },
    { code: '110', name: 'معلف 2×30 مربع اسود', retail: 90, category: 'معالف' },
    { code: '111', name: 'معلف 2×30 دايري اسود', retail: 100, category: 'معالف' },
    { code: '112', name: 'معلف 2×30 مستطيل', retail: 100, category: 'معالف' },
    { code: '113', name: 'معلف 150م ×50 مربع', retail: 140, category: 'معالف' },
    { code: '114', name: 'معلف 1×30 مربع اسود', retail: 50, category: 'معالف' },
    { code: '115', name: 'معلف 1×30 مربع', retail: 75, category: 'معالف' },
    { code: '116', name: 'معلف 1×30 مربع هرمى', retail: 85, category: 'معالف' },
    { code: '117', name: 'معلف 2×50 مستطيل', retail: 160, category: 'معالف' },
    { code: '118', name: 'معلف 1×50 مربع', retail: 105, category: 'معالف' },
    { code: '119', name: 'معلف 1×30 دائري هرمي', retail: 90, category: 'معالف' },
    { code: '120', name: 'معلف 2×30 دائري هرمي', retail: 125, category: 'معالف' },
    { code: '121', name: 'معلف 1×50 دائري', retail: 150, category: 'معالف' },
    { code: '122', name: 'معلف 1×30 دائري', retail: 85, category: 'معالف' },
    { code: '123', name: 'فايبر مضلع', retail: 100, category: 'فايبر' },
    { code: '124', name: 'فايبر صيني صغير', retail: 70, category: 'فايبر' },
    { code: '125', name: 'فايبر صيني', retail: 100, category: 'فايبر' },
    { code: '126', name: 'فايبر دائري وسط', retail: 50, category: 'فايبر' },
    { code: '127', name: 'فايبر دايري طيور', retail: 25, category: 'فايبر' },
    { code: '128', name: 'فايبر جامبو', retail: 135, category: 'فايبر' },
    { code: '129', name: 'غرفة 2×2×1 شنكو', retail: 410, category: 'غرف' },
    { code: '130', name: 'غرفة 1×1×50 بقلاوة', retail: 180, category: 'غرف' },
    { code: '131', name: 'غرفة 4×4×2 4مم 1بوصة', retail: 1400, category: 'غرف' },
    { code: '132', name: 'غرفة 4×4×2 شنكو', retail: 1500, category: 'غرف' },
    { code: '133', name: 'غرفة 4*4*1.5 3/4 -بقلاوه شنكو', retail: 1350, category: 'غرف' },
    { code: '134', name: 'غرفة 4*4*1.5 3/4 - 4 ملى شنكو', retail: 1200, category: 'غرف' },
    { code: '135', name: 'غرفة 4*3*2 3/4 -بقلاوه شنكو', retail: 1100, category: 'غرف' },
    { code: '136', name: 'غرفة 4*3*1.5 3/4 - 4 ملى شنكو', retail: 950, category: 'غرف' },
    { code: '137', name: 'غرفة 3×3×2 شنكو كامل', retail: 1500, category: 'غرف' },
    { code: '138', name: 'غرفة 3×3×2 3و4 ب مزرعة', retail: 950, category: 'غرف' },
    { code: '139', name: 'غرفة 3×3×1ونص شنكو', retail: 900, category: 'غرف' },
    { code: '140', name: 'غرفة 3×3×150 3و4ب 4ملي 1 عمود', retail: 650, category: 'غرف' },
    { code: '141', name: 'غرفة 3×3 ×2 مزرعة 1بوصه', retail: 1000, category: 'غرف' },
    { code: '142', name: 'غرفة 3×3 ×2 شنكو', retail: 1050, category: 'غرف' },
    { code: '143', name: 'غرفة 3×3 ×2 4ملى 1بوصة', retail: 950, category: 'غرف' },
    { code: '144', name: 'غرفة 3*3*2 3/4 - 4 ملى شنكو', retail: 950, category: 'غرف' },
    { code: '145', name: 'غرفة 3*3*1.5 3/4 - 4 ملى شنكو', retail: 850, category: 'غرف' },
    { code: '146', name: 'غرفة 2×2×1 بقلاوة', retail: 450, category: 'غرف' },
    { code: '147', name: 'غرفة 2×2×1 4مل', retail: 400, category: 'غرف' },
    { code: '149', name: 'شنطة شعير 1م', retail: 280, category: 'شنط' },
    { code: '150', name: 'شنطة شعير 1.5م', retail: 370, category: 'شنط' },
    { code: '151', name: 'شبك 4×2 2بوصة 6ملى 10×10', retail: 290, category: 'شبك' },
    { code: '152', name: 'شبك 4×2 1و4بوصة 4ملى 10×10', retail: 220, category: 'شبك' },
    { code: '153', name: 'شبك 4×1ونص 2بوصة 6 ملي 10×10', retail: 250, category: 'شبك' },
    { code: '154', name: 'شبك 4×170 2بوصه 6مم 20×20', retail: 230, category: 'شبك' },
    { code: '155', name: 'شبك 4×170 2بوصة 6ملى 15×15', retail: 230, category: 'شبك' },
    { code: '156', name: 'شبك 4×170 2بوصة 6ملى 10×10', retail: 240, category: 'شبك' },
    { code: '157', name: 'شبك 4×170 2 ب 4ملي 10×10', retail: 215, category: 'شبك' },
    { code: '158', name: 'شبك 4×170 1و4 ب 6ملي ف15', retail: 220, category: 'شبك' },
    { code: '159', name: 'شبك 4×150 1و4ب 4ملم زاوية', retail: 200, category: 'شبك' },
    { code: '160', name: 'شبك 4×1 1ب 4ملي', retail: 120, category: 'شبك' },
    { code: '161', name: 'شبك 3×2 2ب 4ملي', retail: 200, category: 'شبك' },
    { code: '162', name: 'شبك 3×2 1ب مزرعة زاوية', retail: 160, category: 'شبك' },
    { code: '163', name: 'شبك 3×2 2بوصة 6ملى 10×10', retail: 230, category: 'شبك' },
    { code: '164', name: 'شبك 3×2 1و4بوصة مواسير', retail: 220, category: 'شبك' },
    { code: '165', name: 'شبك 3×2 1و4 مزرعة', retail: 180, category: 'شبك' },
    { code: '166', name: 'شبك 3×2 1بوصة مزرعة ماسورة', retail: 160, category: 'شبك' },
    { code: '167', name: 'شبك 3×170سم 1و4 بوصة 6ملى 10×10', retail: 185, category: 'شبك' },
    { code: '168', name: 'شبك 3×170 2ب 4ملي', retail: 180, category: 'شبك' },
    { code: '169', name: 'شبك 3×170 1و4ب 6ملي ف10 زاويه', retail: 185, category: 'شبك' },
    { code: '170', name: 'شبك 3×170 1ب 4ملي', retail: 140, category: 'شبك' },
    { code: '171', name: 'شبك 3×170 2بوصة 6 ملي 10×10', retail: 200, category: 'شبك' },
    { code: '172', name: 'شبك 3×170 2بوصة 15×15', retail: 190, category: 'شبك' },
    { code: '173', name: 'شبك 3×150سم 1بوصة 6ملى ماسورة', retail: 135, category: 'شبك' },
    { code: '174', name: 'شبك 3×150سم 3و4 بوصة 6م زاوية', retail: 125, category: 'شبك' },
    { code: '175', name: 'شبك 3×150سم 3و4 بوصة 4م ماسورة', retail: 110, category: 'شبك' },
    { code: '176', name: 'شبك 3×150 3و4 مزرعه ماسوره 1عمود', retail: 95, category: 'شبك' },
    { code: '177', name: 'شبك 3×150 3و4 4مم ماسورة 1عمود', retail: 100, category: 'شبك' },
    { code: '178', name: 'شبك 3×150 1بوصة 4م ماسوره', retail: 125, category: 'شبك' },
    { code: '179', name: 'شبك 3×150 1ب مزرعة', retail: 120, category: 'شبك' },
    { code: '180', name: 'شبك 3×150 1و4 بوصة مواسير', retail: 200, category: 'شبك' },
    { code: '181', name: 'شبك 3×1 نص بوصة 4م ماسورة', retail: 70, category: 'شبك' },
    { code: '182', name: 'شبك 3×1 3و4 بوصة 4ملى ماسورة', retail: 80, category: 'شبك' },
    { code: '183', name: 'شبك 2×2 3و4ب بقلاوة', retail: 105, category: 'شبك' },
    { code: '184', name: 'شبك 2×1 نص بوصه مزرعه ماسوره', retail: 50, category: 'شبك' },
    { code: '185', name: 'شبك 2×1 نص بوصه 4م ماسوره', retail: 50, category: 'شبك' },
    { code: '186', name: 'شبك 2×1 3و4 بوصة 4م ماصوره', retail: 60, category: 'شبك' },
    { code: '187', name: 'شبك 2×1 نص بوصة 4ملى زاوية', retail: 50, category: 'شبك' },
    { code: '188', name: 'سرير 2×1 1و4ب', retail: 180, category: 'متفرقات' },
    { code: '189', name: 'سداسي 80×80', retail: 85, category: 'سداسي' },
    { code: '190', name: 'سداسى كبير 1م×1م', retail: 165, category: 'سداسي' },
    { code: '191', name: 'برسيم 1م 1بوصه مواسير', retail: 140, category: 'برسيم' },
    { code: '192', name: 'برسيم 1م 1بوصه شبك', retail: 140, category: 'برسيم' },
    { code: '193', name: 'برسيم 1بوصة 2م شبك', retail: 220, category: 'برسيم' },
    { code: '194', name: 'برسيم نص بوصة 2م شبك', retail: 210, category: 'برسيم' },
    { code: '195', name: 'معلف ملح 1 م اسود', retail: 60, category: 'معالف' },
    { code: '196', name: 'معلف 150م ×50 دائري', retail: 180, category: 'معالف' },
    { code: '201', name: 'غرفة 2×2×1 مزرعه', retail: 370, category: 'غرف' },
    { code: '202', name: 'غرفة 3×3×150 مزرعه 1عمود', retail: 700, category: 'غرف' },
    { code: '203', name: 'غرفة 2×1×1 بقلاوه', retail: 350, category: 'غرف' },
    { code: '204', name: 'غرفة 4*4*150 1 ب 4 م', retail: 1300, category: 'غرف' },
    { code: '205', name: 'غرفة 2×1×1 4م', retail: 350, category: 'غرف' },
    { code: '206', name: 'غرفة 4*4*2 1 ب بقلاوه', retail: 1400, category: 'غرف' },
    { code: '207', name: 'برسيم 3و4 ب 2 م شبك', retail: 215, category: 'برسيم' },
    { code: '208', name: 'برسيم نص بوصه 1 م شبك', retail: 130, category: 'برسيم' },
    { code: '209', name: 'برسيم صاج 2 م', retail: 500, category: 'برسيم' },
    { code: '210', name: 'شبك 2 * 150 3و4 ب 4 م زاويه', retail: 75, category: 'شبك' },
    { code: '211', name: 'شبك 2*150 3و4 ب 4م', retail: 75, category: 'شبك' },
    { code: '212', name: 'شبك 3*1 3و4 4 م زاوية', retail: 80, category: 'شبك' },
    { code: '213', name: 'شبك 3*150 3و4 ب 4 م زاويه', retail: 110, category: 'شبك' },
    { code: '214', name: 'شبك 3*150 3و4 ب مزرعه', retail: 105, category: 'شبك' },
    { code: '215', name: 'شبك 3*150 1و4 ب 4 م', retail: 160, category: 'شبك' },
    { code: '216', name: 'شبك 2*150 3و4 ب مزرعه زاويه', retail: 75, category: 'شبك' },
    { code: '217', name: 'شبك 3*2 1و4 ب 4م', retail: 185, category: 'شبك' },
    { code: '218', name: 'شبك 3*2 1ب 4م', retail: 160, category: 'شبك' },
    { code: '219', name: 'زاوية 150 م خفيف', retail: 13, category: 'زوايا' },
    { code: '220', name: 'زاويه 2م خفيف', retail: 17, category: 'زوايا' },
    { code: '221', name: 'معلف طيور 1 م', retail: 50, category: 'معالف' },
    { code: '222', name: 'شبك 4×150 1 ب مزرعه', retail: 155, category: 'شبك' },
    { code: '223', name: 'شبك 3×150 1ب 4م زاويه', retail: 125, category: 'شبك' },
    { code: '224', name: 'شبك 2*150 3و4 ب مزرعه', retail: 75, category: 'شبك' },
    { code: '225', name: 'معلف ملح 1م', retail: 60, category: 'معالف' },
    { code: '226', name: 'شبك 4*2 2ب 4م', retail: 250, category: 'شبك' },
    { code: '227', name: 'شبك 3*1 3و4 ب مزرعه', retail: 75, category: 'شبك' },
    { code: '228', name: 'برسم 1م 3و4ب شبك', retail: 135, category: 'برسيم' },
    { code: '229', name: 'زاويه 150م ثقيل', retail: 20, category: 'زوايا' },
    { code: '230', name: 'زاويه 2م ثقيل', retail: 25, category: 'زوايا' },
    { code: '231', name: 'موجد نار كبير', retail: 170, category: 'متفرقات' },
    { code: '232', name: 'موجد نار صغير', retail: 130, category: 'متفرقات' },
    { code: '233', name: 'معلف 2 *40 ارتفاع 40 اسود', retail: 155, category: 'معالف' },
    { code: '234', name: 'سداسي 2 *1 م بالغطاء', retail: 550, category: 'سداسي' },
    { code: '235', name: 'غطاء سداسي 1*1 م', retail: 80, category: 'سداسي' },
    { code: '236', name: 'شبك 3 × 170 2ب مواسير', retail: 240, category: 'شبك' },
    { code: '237', name: 'شبك 3 ×150 3و4 ب مزرعه ف7 1 ع', retail: 90, category: 'شبك' },
    { code: '238', name: 'شبك 3×150 3و4 ب 4م زاويه 1 عمود', retail: 100, category: 'شبك' },
    { code: '239', name: 'غرفة 4×4×2 1ب 4م شنكو', retail: 1450, category: 'غرف' },
    { code: '240', name: 'شبك 2×150 3و4 ب مزرعه ف7', retail: 70, category: 'شبك' },
    { code: '241', name: 'شبك 3×150 1ب مزرعه ف7', retail: 120, category: 'شبك' },
    { code: '242', name: 'شبك 3×2 3و4ب مزرعه', retail: 135, category: 'شبك' },
    { code: '243', name: 'شبك 3×150 1ب مواسير', retail: 165, category: 'شبك' },
    { code: '244', name: 'شبك 3×2 1و4ب 4م زاويه', retail: 185, category: 'شبك' },
    { code: '245', name: 'غرفة 4×3×2 1ب مزرعه', retail: 1250, category: 'غرف' },
    { code: '246', name: 'غرفة 3×2×150 3و4ب مزرعه', retail: 600, category: 'غرف' },
    { code: '247', name: 'غرفة 3×3×2 1ب بقلاوه', retail: 1000, category: 'غرف' },
    { code: '248', name: 'غرفة 2×2×150 3و4ب 4م شنكو', retail: 550, category: 'غرف' },
    { code: '249', name: 'شبك 3×150 1ب 6م زاويه', retail: 135, category: 'شبك' },
    { code: '250', name: 'شبك 3×150 3و4ب 6م زاويه 1ع', retail: 110, category: 'شبك' },
    { code: '251', name: 'غرفة 3×3×150 3و4ب 4م 1ع شنكو', retail: 750, category: 'غرف' },
    { code: '252', name: 'غرفة 3×3×150 3و4ب مزرعه شنكو', retail: 800, category: 'غرف' },
    { code: '253', name: 'ركاوى صغيره', retail: 10, category: 'متفرقات' },
    { code: '254', name: 'ركاوى كبيره', retail: 15, category: 'متفرقات' },
    { code: '255', name: 'غرفة 3*3*150 3و4 ب 4م', retail: 700, category: 'غرف' },
    { code: '256', name: 'برسيم 1بوصة 2م مواسير', retail: 220, category: 'برسيم' },
    { code: '257', name: 'شبك 2×2 1ب 4م', retail: 110, category: 'شبك' },
    { code: '258', name: 'شبك 2×150 3و4 ب 6م', retail: 85, category: 'شبك' },
    { code: '259', name: 'شبك 2×2 1ب 6م', retail: 120, category: 'شبك' },
    { code: '260', name: 'شبك 3×2 1و4ب 6م 10×10', retail: 195, category: 'شبك' },
    { code: '261', name: 'شبك 4*2 1ب 4م', retail: 180, category: 'شبك' },
    { code: '262', name: 'شبك 3*150 3و4 ب مزرعة ف7', retail: 105, category: 'شبك' },
    { code: '263', name: 'شبك 3*150 1ب 4م زاويه', retail: 125, category: 'شبك' },
    { code: '264', name: 'شبك 3*1 3و4 ب مزرعة زاويه', retail: 70, category: 'شبك' },
    { code: '265', name: 'معلف 2×30 دايري', retail: 110, category: 'معالف' },
    { code: '266', name: 'غرفة 4×3×2 1ب 4م', retail: 1250, category: 'غرف' },
    { code: '267', name: 'شبك 3×1 نص بوصة مزرعه', retail: 65, category: 'شبك' },
    { code: '268', name: 'شبك 3×2 2ب 6م 15×15', retail: 220, category: 'شبك' },
    { code: '269', name: 'شبك 3×170 1و4ب 6م 15×15', retail: 175, category: 'شبك' },
    { code: '270', name: 'شبك 3×170 1و4 ب 4م', retail: 170, category: 'شبك' },
    { code: '271', name: 'شبك 3×1 3و4 ب 6م ماسوره', retail: 90, category: 'شبك' },
    { code: '272', name: 'شبك 4×150 1ب 4م ماسوره', retail: 155, category: 'شبك' },
    { code: '273', name: 'شبك 3×170 3و4 ب 4م 1ع', retail: 125, category: 'شبك' },
    { code: '274', name: 'شبك 3×250 1و4 ب مزرعة', retail: 200, category: 'شبك' },
    { code: '275', name: 'شبك 3×150 فريم 1و4ب + 1ب مواسير', retail: 170, category: 'شبك' },
    { code: '276', name: 'شبك 3×1 3و4 ب 4م + مواسير', retail: 110, category: 'شبك' },
    { code: '277', name: 'غرفة 3×2×150 3و4ب بقلاوه', retail: 700, category: 'غرف' },
    { code: '278', name: 'شبك 2×1 نص ب مزرعه زاوية', retail: 55, category: 'شبك' },
    { code: '279', name: 'شبك 3×1 نص ب 4م زاويه', retail: 70, category: 'شبك' },
    { code: '280', name: 'شبك 3×150 1و4ب 4م زاوية', retail: 150, category: 'شبك' },
    { code: '281', name: 'شبك 3×150 1و4ب 6م 10×10', retail: 165, category: 'شبك' },
    { code: '282', name: 'شبك 4×150 2ب مواسير', retail: 225, category: 'شبك' }
];

const productList = document.getElementById('productList');
const categorySelect = document.getElementById('categorySelect');

function populateCategories() {
    const categories = ['الكل'];
    productsData.forEach(product => {
        if (!categories.includes(product.category)) {
            categories.push(product.category);
        }
    });

    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categorySelect.appendChild(option);
    });
}

function filterProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const selectedCategory = categorySelect.value;
    
    const filtered = productsData.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) || 
                              product.code.includes(searchTerm);
        
        const matchesCategory = (selectedCategory === 'الكل' || product.category === selectedCategory);
        
        return matchesSearch && matchesCategory;
    });
    
    renderProducts(filtered);
}

function renderProducts(products) {
    productList.innerHTML = ''; 

    if (products.length === 0) {
        productList.innerHTML = '<p style="text-align: center; color: #777; padding: 30px;">لا توجد منتجات مطابقة لعملية البحث.</p>';
        return;
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        // ملاحظة: تم حذف حقول PWA (manifest, service-worker) لبيئة Codepen
        card.innerHTML = `
            <div class="product-name">${product.name}</div>
            <div class="product-desc">الكود: ${product.code} | التصنيف: ${product.category}</div>
            <div class="price-row">
                <div class="price-chip">
                    <span class="price-label">السعر الثابت</span>
                    ${product.retail.toFixed(0)} ر.س
                </div>
            </div>
        `;
        productList.appendChild(card);
    });
}

// 🚀 تشغيل الكود عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    populateCategories(); // ملء التصنيفات
    filterProducts();    // عرض القائمة
});