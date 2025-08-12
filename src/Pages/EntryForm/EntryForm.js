import React, { useState } from "react";
import { Button, Form, Input, InputNumber, Switch } from "antd";
import { useEffect } from "react";
import "./EntryForm.css";
import Navbarr from "../../Components/Navbar/Navbar";
import axios from "axios";
import { message } from "antd";
import Swal from "sweetalert2";
const { TextArea } = Input;
function EntryForm() {
  const [form] = Form.useForm();
  const [componentSize, setComponentSize] = useState("default");
  const onFormLayoutChange = ({ size }) => {
    setComponentSize(size);
  };
  const [checkedServise, setCheckedServise] = useState(false);
  const HandlerServise = (checked) => {
    setCheckedServise(checked);
  };
  const OnFinish = async (values) => {
    const objTarget = {
      ...values,
      createDat: new Date(),
      StatePart: values.StatePart ?? false,
    };

    const enteredId = values.id.trim();
    let respons = "";
    try {
      respons = (await axios.get("http://localhost:3001/Assets")).data;
      
    } catch {
      message.error("مشکلی در شبکه پیش آمد دوباره تلاش کنید");
    }
    if (respons.some((obj) => obj.id == enteredId)) {
      form.setFields([
        {
          name: "id",
          errors: ["شناسه وارد شده تکراری است."],
        },
      ]);
      return;
    } else if (!/^\d+$/.test(enteredId)) {
      form.setFields([
        {
          name: "id",
          errors: ["شناسه وارده فقط باید عدد باشد"],
        },
      ]);
      return;
    } else {
      axios.post("http://localhost:3001/Assets", objTarget);
      Swal.fire({
        title: "قطعه با موفقیت ثبت شد",
        timer: 1500,
        icon: "success",
        position: "center",
        width: "400px",
      });
      form.resetFields();
      setCheckedServise(false);
    }
  };
  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        justifyContent: "center",
        display: "flex",
        flexFlow: "column",
        alignItems: "center",
      }}
    >
      <Navbarr />
      <Form
        form={form}
        labelCol={{ span: 6 }}
        wrapperCol={{ span: 18 }}
        layout="horizontal"
        initialValues={{ size: componentSize }}
        onValuesChange={onFormLayoutChange}
        onFinish={OnFinish}
        size={componentSize}
        style={{
          backgroundColor: "#dddedfff",
          maxWidth: 600,
          width: "100%",
          padding: 32,
          borderRadius: 16,
          border: "1px solid #d1d5db",
          boxShadow: `
      0 4px 6px rgba(0, 0, 0, 0.1),   
      0 10px 15px rgba(0, 0, 0, 0.05) 
    `,
        }}
      >
        <Form.Item
          label="نام قطعه"
          name="PartName"
          rules={[{ required: true, message: "نام قطعه را وارد کنید." }]}
        >
          <Input />
        </Form.Item>
        <Form.Item label="فعال" valuePropName="checked" name="StatePart">
          <Switch onChange={HandlerServise} />
        </Form.Item>
        {checkedServise && (
          <Form.Item
            label="سرویس بر حسب روز"
            name="DateServis"
            rules={[
              { required: true, message: "تاریخ سرویس دهی را وارد کنید" },
            ]}
          >
            <InputNumber min={0} max={100} />
          </Form.Item>
        )}
        <Form.Item
          label="شناسه منحصربه فرد"
          name="id"
          rules={[
            { required: true, message: "لطفا شناسه وارد کنید برای قطعه" },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item label="توضیحات اضافه" name="DescriptionPart">
          <TextArea rows={4} placeholder="متن توضیح را اینجا بنویسید..." />
        </Form.Item>
        <Form.Item label="  ">
          <Button htmlType="submit" style={{ padding: "20px", width: "90px" }}>
            ثبت
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}

export default EntryForm;
