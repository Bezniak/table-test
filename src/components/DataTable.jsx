import React, {useMemo} from "react";
import {Button, Space, Table} from "antd";
import {DeleteOutlined, EditOutlined} from "@ant-design/icons";

const DataTable = ({data, onEdit, onDelete}) => {
    const columns = useMemo(
        () => [
            {title: "Имя", dataIndex: "name", sorter: (a, b) => a.name.localeCompare(b.name)},
            {title: "Дата", dataIndex: "date", sorter: (a, b) => new Date(a.date) - new Date(b.date)},
            {title: "Число", dataIndex: "number", sorter: (a, b) => a.number - b.number},
            {
                title: "Действия",
                render: (_, record) => (
                    <Space>
                        <Button icon={<EditOutlined/>} onClick={() => onEdit(record)}/>
                        <Button danger icon={<DeleteOutlined/>} onClick={() => onDelete(record.key)}/>
                    </Space>
                ),
            },
        ],
        [onEdit, onDelete]
    );

    return (
        <Table
            columns={columns}
            dataSource={data}
            pagination={{pageSize: 8}}
            rowKey="key"
            className="overflow-x-auto"
        />
    );
};

export default DataTable;
