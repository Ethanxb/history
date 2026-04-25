import request from '@/utils/request';

/**
 * 分页查询诗作（JSON格式，后端@RequestBody接收）
 * @param {Object} data - { pageNum, pageSize, poetId }
 */
export function getPoemPage(data) {
    return request({
        url: '/poem/list',
        method: 'post',
        data
    });
}

/**
 * 新增诗作（form-data格式，后端@RequestParam接收）
 * @param {FormData} formData - 包含 title、content、poet_id、creation_year
 */
export function addPoem(formData) {
    return request({
        url: '/poem/add',
        method: 'post',
        headers: { 'Content-Type': 'multipart/form-data' },
        data: formData
    });
}

/**
 * 更新诗作（form-data格式，后端@RequestParam接收）
 * @param {FormData} formData - 包含 id、title、content、poet_id、creation_year
 */
export function updatePoem(formData) {
    return request({
        url: '/poem/update',
        method: 'post',
        headers: { 'Content-Type': 'multipart/form-data' },
        data: formData
    });
}

/**
 * 删除诗作（form-data格式，后端@RequestParam接收）
 * @param {number} id - 诗作ID
 */
export function deletePoem(id) {
    const formData = new FormData();
    formData.append('id', id.toString()); // 确保为字符串类型
    return request({
        url: '/poem/delete',
        method: 'post',
        headers: { 'Content-Type': 'multipart/form-data' },
        data: formData
    });
}

/**
 * 获取所有诗人（用于下拉选择）
 */
export function getAllPoets() {
    return request({
        url: '/poet/getAll',
        method: 'get'
    });
}