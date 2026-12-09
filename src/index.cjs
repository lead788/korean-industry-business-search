'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	searchFoodBusinesses: { path: "/rest/biz_search_food", method: "POST" },
	searchCafeBusinesses: { path: "/rest/biz_search_cafe", method: "POST" },
	searchMedicalBusinesses: { path: "/rest/biz_search_medical", method: "POST" },
	searchBeautyBusinesses: { path: "/rest/biz_search_beauty", method: "POST" },
	searchAcademyBusinesses: { path: "/rest/biz_search_academy", method: "POST" },
	searchFactories: { path: "/rest/biz_search_factory", method: "POST" },
	searchItBusinesses: { path: "/rest/biz_search_it", method: "POST" },
	searchConstructionBusinesses: { path: "/rest/biz_search_construction", method: "POST" },
	searchRealtyBusinesses: { path: "/rest/biz_search_realty", method: "POST" },
};

/** 외식·요식업 사업자 검색 */
function searchFoodBusinesses(input, options) {
	return request(OPS.searchFoodBusinesses, input, options);
}

/** 카페·디저트 사업자 검색 */
function searchCafeBusinesses(input, options) {
	return request(OPS.searchCafeBusinesses, input, options);
}

/** 병원·약국·의료기관 검색 */
function searchMedicalBusinesses(input, options) {
	return request(OPS.searchMedicalBusinesses, input, options);
}

/** 뷰티·미용·헬스 사업자 검색 */
function searchBeautyBusinesses(input, options) {
	return request(OPS.searchBeautyBusinesses, input, options);
}

/** 교육·학원·교습소 검색 */
function searchAcademyBusinesses(input, options) {
	return request(OPS.searchAcademyBusinesses, input, options);
}

/** 전국 등록공장·제조업 검색 */
function searchFactories(input, options) {
	return request(OPS.searchFactories, input, options);
}

/** IT·소프트웨어·스타트업 검색 */
function searchItBusinesses(input, options) {
	return request(OPS.searchItBusinesses, input, options);
}

/** 건설·건축·인테리어 사업자 검색 */
function searchConstructionBusinesses(input, options) {
	return request(OPS.searchConstructionBusinesses, input, options);
}

/** 부동산·공인중개사 검색 */
function searchRealtyBusinesses(input, options) {
	return request(OPS.searchRealtyBusinesses, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		searchFoodBusinesses: bind(searchFoodBusinesses),
		searchCafeBusinesses: bind(searchCafeBusinesses),
		searchMedicalBusinesses: bind(searchMedicalBusinesses),
		searchBeautyBusinesses: bind(searchBeautyBusinesses),
		searchAcademyBusinesses: bind(searchAcademyBusinesses),
		searchFactories: bind(searchFactories),
		searchItBusinesses: bind(searchItBusinesses),
		searchConstructionBusinesses: bind(searchConstructionBusinesses),
		searchRealtyBusinesses: bind(searchRealtyBusinesses),
	};
}

module.exports = searchFoodBusinesses;
module.exports.default = searchFoodBusinesses;
Object.assign(module.exports, { searchFoodBusinesses, searchCafeBusinesses, searchMedicalBusinesses, searchBeautyBusinesses, searchAcademyBusinesses, searchFactories, searchItBusinesses, searchConstructionBusinesses, searchRealtyBusinesses, createClient, ApickError });
