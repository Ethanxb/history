import request from '@/utils/request';

/**
 * 分页查询生平事件
 * @param {Object} data - { pageNum, pageSize, poetId }
 */
export function getLifePage(data) {
    return request({
        url: '/life/list',
        method: 'post',
        data
    });
}

/**
 * 新增生平事件
 * @param {FormData} formData - 包含 poet_id、event_year、description
 */
export function addLife(formData) {
    return request({
        url: '/life/add',
        method: 'post',
        headers: { 'Content-Type': 'multipart/form-data' },
        data: formData
    });
}

/**
 * 更新生平事件
 * @param {FormData} formData - 包含 id、poet_id、event_year、description
 */
export function updateLife(formData) {
    return request({
        url: '/life/update',
        method: 'post',
        headers: { 'Content-Type': 'multipart/form-data' },
        data: formData
    });
}

/**
 * 删除生平事件
 * @param {number} id - 事件ID
 */
export function deleteLife(id) {
    const formData = new FormData();
    formData.append('id', id.toString());
    return request({
        url: '/life/delete',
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