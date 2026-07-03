"use client";

import { useState } from "react";
import ButtonViewAll from "../ui/ButtonViewAll";
import Container from "../ui/Container";
import { FaqItem } from "./FAQItem";

export default function FAQ({ data: _ }: { data?: any }) {
  const data = {
    _key: "faq",
    _type: "faq",
    title: "Câu hỏi",
    description: "Những thắc mắc thường gặp khi đầu tư bất động sản cùng Đông Hòa",
    footerTitle: "Còn thắc mắc khác?",
    footerDescription: "Liên hệ với chúng tôi để được tư vấn chi tiết",
    // items: [
    //   {
    //     question: "Tôi có thể vay được không?",
    //     answer:
    //       "Đông Hòa kết nối bạn với các ngân hàng hàng đầu để duyệt hồ sơ nhanh chóng. Chúng tôi hỗ trợ toàn bộ quy trình từ chuẩn bị tài liệu đến ký kết hợp đồng vay. Với mạng lưới rộng, khả năng phê duyệt của bạn sẽ cao hơn.",
    //   },
    //   {
    //     question: "Giá gốc có thực sự rẻ hơn?",
    //     answer:
    //       "Giá gốc từ chủ đầu tư có nghĩa là bạn không trả thêm chi phí trung gian. Đông Hòa là đơn vị phân phối chính thức, nên bạn mua trực tiếp với giá tốt nhất. Sự chênh lệch có thể lên đến hàng trăm triệu đồng tùy theo dự án.",
    //   },
    //   {
    //     question: "Pháp lý được kiểm tra kỹ không?",
    //     answer:
    //       "Đội ngũ pháp lý của chúng tôi thẩm định từng hợp đồng, từ ký kết đến bàn giao sổ đỏ. Bạn sẽ nhận được báo cáo chi tiết về tình trạng pháp lý của dự án. Quyền lợi của bạn được bảo vệ ở mọi bước.",
    //   },
    //   {
    //     question: "Sau khi mua thì sao?",
    //     answer:
    //       "Hậu mãi của Đông Hòa không kết thúc khi bạn ký hợp đồng. Chúng tôi theo sát tiến độ xây dựng, cập nhật định kỳ và hỗ trợ bàn giao. Bạn luôn có người để tư vấn về các vấn đề liên quan đến tài sản của mình.",
    //   },
    //   {
    //     question: "Có thể truy cập giỏ hàng sớm không?",
    //     answer:
    //       "Khách hàng của Đông Hòa được quyền truy cập dự án trước khi công bố rộng rãi. Điều này cho bạn cơ hội chọn vị trí tốt nhất với giá sớm nhất. Đăng ký ngay để không bỏ lỡ những cơ hội này.",
    //   },
    // ],
    items: [
      {
        id: 1,
        category: "Căn hộ Chung cư",
        question: "Quy trình mua căn hộ trả góp qua ngân hàng như thế nào?",
        answer:
          "Khách hàng cần chuẩn bị vốn tự có từ 20% - 30% giá trị căn hộ. Phần còn lại ngân hàng sẽ giải ngân dựa trên thẩm định thu nhập và tài sản thế chấp. Thời gian vay linh hoạt từ 20-35 năm kèm các gói lãi suất ưu đãi.",
      },
      {
        id: 2,
        category: "Căn hộ Chung cư",
        question: "Các loại phí dịch vụ hàng tháng bao gồm những gì?",
        answer: "Bao gồm: Phí quản lý (vệ sinh, an ninh, cảnh quan tính theo diện tích thông thủy), phí gửi xe theo biểu phí tòa nhà, và chi phí điện, nước theo giá nhà nước quy định.",
      },
      {
        id: 3,
        category: "Căn hộ Chung cư",
        question: "Sự khác biệt giữa diện tích Thông thủy và diện tích Tim tường là gì?",
        answer:
          "Diện tích Tim tường tính từ tâm tường bao quanh và ngăn căn hộ. Diện tích Thông thủy (diện tích sử dụng) là phần diện tích thực tế có thể trải thảm. Sổ hồng hiện nay ghi nhận theo diện tích thông thủy.",
      },
      {
        id: 4,
        category: "Căn hộ Chung cư",
        question: "Thời hạn sở hữu chung cư là bao lâu?",
        answer: "Căn hộ trên đất ở ổn định lâu dài được cấp sổ hồng sở hữu lâu dài. Đối với loại hình Officetel hoặc căn hộ trên đất thương mại dịch vụ, thời hạn thường là 50 năm.",
      },
      {
        id: 5,
        category: "Căn hộ Chung cư",
        question: "Tôi có được phép thay đổi thiết kế bên trong căn hộ không?",
        answer: "Bạn có thể thay đổi nội thất và tường ngăn nhẹ không chịu lực. Tuy nhiên, các thay đổi về kết cấu chịu lực, hệ thống điện nước chung hoặc mặt ngoài phải được Ban quản lý phê duyệt.",
      },
      {
        id: 6,
        category: "Bất động sản Hạng sang",
        question: "Điều gì định nghĩa một bất động sản là 'Hạng sang'?",
        answer: "Định nghĩa qua: Vị trí độc bản (trung tâm hoặc ven sông), tiện ích đặc quyền (Concierge 24/7, hồ bơi riêng), và vật liệu bàn giao từ các thương hiệu danh tiếng toàn cầu.",
      },
      {
        id: 7,
        category: "Bất động sản Hạng sang",
        question: "Tính bảo mật và riêng tư được đảm bảo như thế nào?",
        answer: "Sử dụng an ninh đa lớp: Nhận diện khuôn mặt, thang máy riêng (Private Lift), đội ngũ bảo vệ chuyên nghiệp và các khu vực sinh hoạt tách biệt hoàn toàn với bên ngoài.",
      },
      {
        id: 8,
        category: "Bất động sản Hạng sang",
        question: "Dịch vụ quản gia (Butler Service) bao gồm những gì?",
        answer: "Hỗ trợ đặt tiệc tại gia, vé máy bay, chăm sóc thú cưng, quản lý bảo trì căn hộ và thực hiện các yêu cầu cá nhân hóa khác cho chủ nhân.",
      },
      {
        id: 9,
        category: "Bất động sản Hạng sang",
        question: "Tiềm năng tăng giá và tính thanh khoản của phân khúc này ra sao?",
        answer: "Do số lượng giới hạn và quỹ đất đắc địa khan hiếm, đây là tài sản trú ẩn an toàn, có khả năng tăng giá mạnh và ít bị ảnh hưởng bởi biến động thị trường đại chúng.",
      },
      {
        id: 10,
        category: "Bất động sản Hạng sang",
        question: "Tôi có thể mua bất động sản hạng sang dưới hình thức pháp nhân không?",
        answer: "Hoàn toàn được. Việc mua dưới tên doanh nghiệp giúp tối ưu hóa thuế, quản lý tài sản tập trung hoặc sử dụng làm nơi tiếp khách cao cấp cho công ty.",
      },
    ],
  };
  if (!data) return null;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Container>
      <div className="lg:mb-20 mb-10">
        <h2 className="text-4xl lg:text-5xl text-[#0A0B10] uppercase mb-4 tracking-tight">{data.title}</h2>

        <p className="text-[20px] leading-[150%]">{data?.description}</p>
      </div>

      <div className="border-t border-gray-200">
        {data.items?.map((item: any, index: number) => {
          const isOpen = openIndex === index;
          return <FaqItem key={index} question={item.question} answer={item.answer} isOpen={isOpen} toggleAccordion={() => toggleAccordion(index)} />;
        })}
      </div>

      <div className="lg:mt-20 mt-10">
        <h3 className="text-icon-sm sm:text-[28px] lg:text-icon-md leading-[120%] font-bold mb-4">{data?.footerTitle}</h3>
        <p className="text-[18px] leading-[150%] mb-6">{data?.footerDescription}</p>
        <ButtonViewAll text="Liên hệ" />
      </div>
    </Container>
  );
}
