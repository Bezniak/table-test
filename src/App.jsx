import React, {useMemo, useState} from "react";
import {Button, Card, Input} from "antd";
import {PlusOutlined, SearchOutlined} from "@ant-design/icons";
import DataTable from "./components/DataTable";
import RecordModal from "./components/RecordModal";
import {useLocalStorage} from "./hooks/useLocalStorage.js";

const App = () => {
    const [data, setData] = useLocalStorage("records", [
        {key: "1", name: "Ирина С.", date: "19.08.2025", number: 42},
        {key: "2", name: "Мария К.", date: "22.08.2025", number: 128},
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingRecord, setEditingRecord] = useState(null);
    const [search, setSearch] = useState("");

    const openModal = (record = null) => {
        setEditingRecord(record);
        setIsModalOpen(true);
    };

    const handleDelete = (key) => setData(prev => prev.filter(item => item.key !== key));

    const handleSave = (values) => {
        const newRecord = {...values, date: values.date.format("DD.MM.YYYY")};

        setData(prev =>
            editingRecord
                ? prev.map(item => (item.key === editingRecord.key ? {...item, ...newRecord} : item))
                : [...prev, {key: Date.now().toString(), ...newRecord}]
        );
        setIsModalOpen(false);
    };

    const filteredData = useMemo(
        () =>
            data.filter(item =>
                Object.values(item).some(value =>
                    String(value).toLowerCase().includes(search.toLowerCase())
                )
            ),
        [data, search]
    );

    return (
        <div className="flex justify-center p-6 bg-gray-50 min-h-screen">
            <Card
                className="w-full max-w-3xl shadow-lg rounded-2xl"
                title={
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <span className="font-semibold text-lg">Таблица</span>
                        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 w-full sm:w-auto">
                            <Input
                                allowClear
                                prefix={<SearchOutlined/>}
                                placeholder="Поиск по всем полям"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full sm:w-64"
                            />
                            <Button type="primary" icon={<PlusOutlined/>} onClick={() => openModal()}>
                                Добавить
                            </Button>
                        </div>
                    </div>
                }
            >
                <DataTable
                    data={filteredData}
                    onEdit={openModal}
                    onDelete={handleDelete}
                />
            </Card>

            <RecordModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                record={editingRecord}
            />
        </div>
    );
};

export default App;
