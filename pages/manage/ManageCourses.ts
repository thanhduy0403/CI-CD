import { Page, Locator, expect } from "@playwright/test";

class Managemnt {
  readonly page: Page;
  readonly title: Locator;
  readonly inputSearch: Locator;
  // modal thêm course
  readonly addNewCourse: Locator;
  readonly modalTitle: Locator;
  // nhập thông tin vào form
  readonly thumbnail: Locator;
  readonly course_Name: Locator;
  readonly description: Locator;
  readonly instructor: Locator;
  readonly price: Locator;
  readonly starts_From: Locator;
  readonly ends_On: Locator;
  readonly permanent: Locator;
  // Dropdown category
  readonly categoryBtn: Locator;
  readonly categoryMenu: Locator;
  readonly btnSave: Locator;
  // thông báo lỗi khi tạo thất bại
  readonly errorMessage: Locator;
  constructor(page: Page) {
    this.page = page;
    this.title = page.getByRole("heading", {
      name: /Manage Courses/,
    });
    // tìm đến input search
    this.inputSearch = page.getByPlaceholder(
      "Search by course name, instructor name or category",
    );
    // button thêm mới
    this.addNewCourse = page.getByRole("button", { name: "Add New Course" });
    this.modalTitle = page.locator(".modal-title", {
      hasText: "Add New Course",
    });
    // nhập thông tin courses vào modal
    this.thumbnail = page.locator('input[type="file"]'); // Không cần id, dùng type="file" là đủ
    this.course_Name = page.locator("#name");
    this.description = page.locator("#description");
    this.instructor = page.locator("#instructorNameId");
    this.price = page.locator("#price");
    this.starts_From = page.locator('input[name="startDate"]');
    this.ends_On = page.locator('input[name="endDate"]');
    this.permanent = page.locator("#isPermanent");
    // Dropdown Category
    this.categoryBtn = page.locator(".menu-btn");
    this.categoryMenu = page.locator(".menu-items");
    // button save
    this.btnSave = page.getByRole("button", { name: "Save" });
    // thông báo lỗi
    this.errorMessage = page.getByText("Please fill all the fields");
  }
  async searchData(inputSearch: string) {
    await this.inputSearch.fill(inputSearch);
  }
  async clickAddNewCourse() {
    await this.addNewCourse.click();
  }
  async expectModalAddCourse() {
    await expect(this.modalTitle).toBeVisible();
  }
  // xử lý form (truyền từng tham số)
  async fillCourseFrom(
    thumbnail: string,
    courseName: string,
    description: string,
    instructor: string,
    price: string,
    startsFrom: string,
    endsOn: string,
    permanent: boolean,
    category: string,
  ) {
    // upload file
    if (thumbnail) {
      await this.thumbnail.setInputFiles(thumbnail);
    }
    // điền text vào form
    await this.course_Name.fill(courseName);
    await this.description.fill(description);
    await this.instructor.fill(instructor);
    await this.price.fill(price);
    // điền date
    await this.starts_From.fill(startsFrom);
    // await this.starts_From.press(startsFrom);
    await this.ends_On.fill(endsOn);
    // await this.ends_On.press(endsOn);
    // checkbox
    if (permanent) {
      await this.permanent.check();
    } else {
      await this.permanent.uncheck();
    }
    // category
    if (category) {
      await this.categoryBtn.click();
      await expect(this.categoryMenu).toBeVisible();
      await this.categoryMenu
        .getByRole("button", { name: category, exact: true })
        .click();
    }
  }
  async clickSave() {
    await this.btnSave.click();
  }
  // đóng modal khi tạo thành công
  async expectModalClosed() {
    await expect(this.modalTitle).toBeHidden();
  }
  // Thông báo khi tạo thất bại
  async expectErrorMessageVisible() {
    await expect(this.errorMessage).toBeVisible();
  }
}

export default Managemnt;
