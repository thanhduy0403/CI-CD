import path from "path";

export interface CourseData {
  thumbnail: string;
  courseName: string;
  description: string;
  instructor: string;
  price: string;
  startsFrom: string;
  endsOn: string;
  permanent: boolean;
  category: string;
}

const IMAGE_PATH = path.resolve(process.cwd(), "fixtures/images/test.jpg");

// Hàm tạo tên ngẫu nhiên (Ghép tên gốc + Timestamp)
const randomName = (baseName: string) => `${baseName} ${Date.now()}`;

export const manageCourseData = [
  {
    testCase: "Add course - Full valid data",
    data: {
      thumbnail: IMAGE_PATH,
      courseName: randomName("Playwright Masterclass 2027"),
      description: "Khóa học tự động hóa kiểm thử toàn diện nhất.",
      instructor: "Nguyen Van A",
      price: "1500000",
      startsFrom: "12/03/2026",
      endsOn: "01/04/2027",
      permanent: true,
      category: "testing",
    } as CourseData,
    expectedSaveSuccess: true,
    isSmoke: true,
  },
  {
    testCase: "Add course - Missing Name",
    data: {
      thumbnail: IMAGE_PATH,
      courseName: "",
      description: "Khóa học test",
      instructor: "Nguyen Van B",
      price: "100000",
      startsFrom: "12/01/2026",
      endsOn: "01/01/2027",
      permanent: true,
      category: "testing",
    } as CourseData,
    expectedSaveSuccess: false,
    isSmoke: false,
  },
  {
    testCase: "Add course - Negative Price",
    data: {
      thumbnail: IMAGE_PATH,
      // Random tên
      courseName: randomName("Khóa học âm tiền"),
      description: "Khóa học test",
      instructor: "Nguyen Van C",
      price: "-50000", // Giá âm
      startsFrom: "12/01/2026",
      endsOn: "01/01/2027",
      permanent: true,
      category: "JavaScript",
    } as CourseData,
    expectedSaveSuccess: true,
    isSmoke: false,
  },
  {
    testCase: "Add course - Missing Category",
    data: {
      thumbnail: IMAGE_PATH,
      courseName: randomName("Khóa học thiếu category"),
      description: "Khóa học test không chọn category",
      instructor: "Nguyen Van D",
      price: "200000",
      startsFrom: "12/01/2026",
      endsOn: "01/01/2027",
      permanent: true,
      category: "",
    } as CourseData,
    expectedSaveSuccess: false,
    isSmoke: false,
  },
];
