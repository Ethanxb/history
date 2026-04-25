import request from '@/utils/request';

// 获取诗人分页列表
export function getPoetPage(data) {
    return request({
        url: '/poet/list',
        method: 'post',
        data
    });
}

// 获取所有诗人
export function getAllPoets() {
    return request({
        url: '/poet/getAll',
        method: 'get'
    });
}

// 根据ID获取诗人详情（若需要，可保留）
export function getPoetById(id) {
    return request({
        url: `/poet/${id}`,
        method: 'get'
    });
}

// 新增诗人（直接传递FormData）
export function addPoet(formData) {
    return request({
        url: '/poet/add',
        method: 'post',
        // FormData会自动设置正确的Content-Type，无需手动指定
        data: formData
    });
}

// 更新诗人（直接传递FormData）
export function updatePoet(formData) {
    return request({
        url: '/poet/update',
        method: 'post',
        // FormData会自动设置正确的Content-Type，无需手动指定
        data: formData
    });
}

// 删除诗人
export function deletePoet(id) {
    const formData = new FormData();
    formData.append('id', id);
    return request({
        url: '/poet/delete',
        method: 'post',
        data: formData
    });
}