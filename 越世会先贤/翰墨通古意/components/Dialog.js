import React from 'react';
import { CalendarOutlined, SunOutlined, CommentOutlined, UserOutlined, PlusOutlined } from '@ant-design/icons';

const Dialog = () => {
    return (
        <div className="dialog">
            {/* 对话框内容 */}
            <div>对话框内容</div>
            {/* 右侧图标 */}
            <div className="icons-right">
                <CalendarOutlined />
                <SunOutlined />
                <CommentOutlined />
                <UserOutlined />
                <PlusOutlined />
            </div>
        </div>
    );
};

export default Dialog;