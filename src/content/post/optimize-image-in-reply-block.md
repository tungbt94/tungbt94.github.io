---
title: "Tối ưu ảnh cho website ReplyBlock"
---

Vào một chiều đẹp trời ngồi cafe một mình và bị người yêu đang đi biển gửi hình cho gato, mình quyết định ngồi optimize image của project đang làm. Nghe cũng chả liên quan gì đến nhau lắm nhỉ ~.~ Thôi kệ, bắt đầu nhé :panda_face:

## Nguyên nhân
- Mình thấy tốc độ load trang khá chậm, khi xem tab network thì thấy có 1 số ảnh khá tốn dung lượng => quyết định tìm hiểu và giảm size những file nào có thể

- Vì mình đang học go nên viết = go luôn. Code còn cùi, các cao thủ golang chỉ giáo giúp em với ^^

## Từng bước

<div class="custom-block tip">
<p class="custom-block-title">Bước 0</p>
<p>Loại bỏ file thừa</p>
</div>

Để đỡ tốn thời gian vô ích, mình xoá hết các file không dùng trong project để đỡ tốn thời gian và dung lượng :D

<div class="custom-block tip">
<p class="custom-block-title">Bước 1</p>
<p>Tải phần mềm convert của imagemagick</p>
</div>

Chúng ta sẽ cần tool này để convert ảnh. Vậy nên download thôi.

[Link](https://www.imagemagick.org/script/convert.php)

Vì mình từng tải imagemagick khi làm việc ở công ty cũ rồi nên không cầi tải nữa :D


<div class="custom-block tip">
<p class="custom-block-title">Bước 2</p>
<p>Liệt kê các file ảnh + dung lượng</p>
</div>

Vì convert chỉ tác dụng với png, jpg, gif nên chỉ cần liệt kê các file này thôi nhé :D

![Code](/img/optimize-image-in-reply-block/scan-function.png)

Và ta sẽ có kết quả:

![Code](/img/optimize-image-in-reply-block/scan-result.png)

<div class="custom-block tip">
<p class="custom-block-title">Bước 3</p>
<p>Convert file</p>
</div>

Vì imagemagick chạy bằng command line nên chúng ta cần xài "exec.Command". Và mình cũng cần lưu kết quả lại cho mọi người trong team xem nên sẽ lưu kết quả vào file :D

![Code](/img/optimize-image-in-reply-block/convert-function.png)

Hehe, một phần kết quả cuối đây:

![Code](/img/optimize-image-in-reply-block/convert-result.png)


Cũng ấn tượng đấy chứ phải không? Việc giảm dung lượng file ảnh giúp cho việc load trang nhanh hơn phần nào, tăng trải nghiệm người dùng. Code mình để ở link dưới:

[Code](https://gist.github.com/tungbt94/187a25dbfe57898d4170135a35ace317)
