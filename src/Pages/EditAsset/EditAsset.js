import { useParams } from "react-router-dom";
import "./EditAsset.css";
import React, { useState } from "react";
import { Button, Form, Input, InputNumber, Switch } from "antd";
import { useEffect } from "react";
import Navbarr from "../../Components/Navbar/Navbar";
import axios from "axios";
import { message } from "antd";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
const { TextArea } = Input;
function EditAsset() {
  const IdAsset = useParams().IdAsset;
  const [data, setData] = useState({});
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [checkedServise, setCheckedServise] = useState(false);
  const [form] = Form.useForm();
  useEffect(() => {
    axios
      .get(`http://localhost:3001/Assets/${IdAsset}`)
      .then((respons) => setData(respons.data))
      .catch(() => setError("خطا در دریافت اطلاعات"));
  }, []);
  useEffect(() => {
    form.setFieldsValue(data);
    setCheckedServise(data.StatePart ? true : false);
  }, [data]);
  if (error) {
    form.setFields([
      {
        name: "PartName",
        errors: ["خطا در دریافت اطلاعات"],
      },
      {
        name: "StatePart",
        errors: ["خطا در دریافت اطلاعات"],
      },
      {
        name: "id",
        errors: ["خطا در دریافت اطلاعات"],
      },
      {
        name: "DescriptionPart",
        errors: ["خطا در دریافت اطلاعات"],
      },
    ]);
  }
  const HandlerServise = (checked) => {
    setCheckedServise(checked);
  };
  const OnFinish = async (values) => {
    let objTarget = { ...values ,createDat:data.createDat};
    let respons = "";
    try {
      respons = (await axios.get("http://localhost:3001/Assets")).data;
    } catch {
      message.error("مشکلی در شبکه پیش آمد دوباره تلاش کنید");
    }
    const filteredList = respons.filter((obj) => obj.id !== IdAsset);
    if (filteredList.some((obj) => obj.id == values.id)) {
      form.setFields([
        {
          name: "id",
          errors: ["شناسه وارد شده تکراری است."],
        },
      ]);
      return;
    } else if (!/^\d+$/.test(values.id)) {
      form.setFields([
        {
          name: "id",
          errors: ["شناسه وارده فقط باید عدد باشد"],
        },
      ]);
      return;
    } else {
      axios.put(`http://localhost:3001/Assets/${IdAsset}`, objTarget);
      Swal.fire({
        title: "قطعه با موفقیت ویرایش شد",
        timer: 1500,
        icon: "success",
        position: "center",
        width: "400px",
      });
      setTimeout(() => {
        navigate("/");
      }, 1000);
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
        initialValues={data}
        onValuesChange={(changedValues) =>
          setData((prev) => ({ ...prev, ...changedValues }))
        }
        onFinish={OnFinish}
        size={"default"}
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
            ویرایش
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}
export default EditAsset;
