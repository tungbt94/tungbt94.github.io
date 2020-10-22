# Tối ưu ảnh cho website ReplyBlock

Vào một chiều đẹp trời ngồi cafe một mình và bị người yêu đang đi biển gửi hình cho gato, mình quyết định ngồi optimize image của project đang làm. Nghe cũng chả liên quan gì đến nhau lắm nhỉ ~.~ Thôi kệ, bắt đầu nhé :panda_face:

## Nguyên nhân
- Mình thấy tốc độ load trang khá chậm, khi xem tab network thì thấy có 1 số ảnh khá tốn dung lượng => quyết định tìm hiểu và giảm size những file nào có thể

- Vì mình đang học go nên viết = go luôn. Code còn cùi, các cao thủ golang chỉ giáo giúp em với ^^

## Từng bước
::: tip Bước 0
Loại bỏ file thừa
:::

Để đỡ tốn thời gian vô ích, mình xoá hết các file không dùng trong project để đỡ tốn thời gian và dung lượng :D

::: tip Bước 1
Tải phần mềm convert của imagemagick
:::

Chúng ta sẽ cần tool này để convert ảnh. Vậy nên download thôi.

[Link](https://www.imagemagick.org/script/convert.php)

Vì mình từng tải imagemagick khi làm việc ở công ty cũ rồi nên không cầi tải nữa :D


::: tip Bước 2
Liệt kê các file ảnh + dung lượng
:::

Vì convert chỉ tác dụng với png, jpg, gif nên chỉ cần liệt kê các file này thôi nhé :D

![Code](../assets/img/optimize-image-in-reply-block/scan-function.png)

Và ta sẽ có kết quả:

![Code](../assets/img/optimize-image-in-reply-block/scan-result.png)

::: tip Bước 3
Convert file
:::

Vì imagemagick chạy bằng command line nên chúng ta cần xài "exec.Command". Và mình cũng cần lưu kết quả lại cho mọi người trong team xem nên sẽ lưu kết quả vào file :D

![Code](../assets/img/optimize-image-in-reply-block/convert-function.png)

Hehe, một phần kết quả cuối đây:

![Code](../assets/img/optimize-image-in-reply-block/convert-result.png)


Cũng ấn tượng đấy chứ phải không? Việc giảm dung lượng file ảnh giúp cho việc load trang nhanh hơn phần nào, tăng trải nghiệm người dùng. Code mình để ở link dưới:

[Code](https://gist.github.com/tungbt94/187a25dbfe57898d4170135a35ace317)
