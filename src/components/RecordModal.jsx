import React from "react";
import {DatePicker, Form, Input, InputNumber, Modal} from "antd";
import dayjs from "dayjs";

const RecordModal = ({open, onClose, onSave, record}) => {
    const [form] = Form.useForm();

    const handleOk = async () => {
        try {
            const values = await form.validateFields();
            onSave(values);
            form.resetFields();
        } catch (error) {
            console.log("Validation failed:", error);
        }
    };

    return (
        <Modal
            destroyOnHidden
            title={record ? "Редактировать запись" : "Добавить запись"}
            open={open}
            onCancel={() => {
                onClose();
                form.resetFields();
            }}
            onOk={handleOk}
            okText="Сохранить"
            cancelText="Отмена"
            className="max-w-lg md:w-full rounded-2xl p-4 animate-modalIn"
            maskClassName="bg-black bg-opacity-30 backdrop-blur-sm"
        >
            <Form
                form={form}
                layout="vertical"
                initialValues={
                    record
                        ? {...record, date: dayjs(record.date, "DD.MM.YYYY")}
                        : {}
                }
            >
                <Form.Item label="Имя" name="name" rules={[{required: true, message: "Введите имя"}]}>
                    <Input/>
                </Form.Item>
                <Form.Item label="Дата" name="date" rules={[{required: true, message: "Выберите дату"}]}>
                    <DatePicker className="w-full"/>
                </Form.Item>
                <Form.Item label="Число" name="number" rules={[{required: true, message: "Введите число"}]}>
                    <InputNumber className="w-full"/>
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default RecordModal;
