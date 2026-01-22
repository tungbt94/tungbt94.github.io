<template>
	<div class="disc-assessment">
		<h2>Kiểm tra Tính cách DISC</h2>
		<div v-for="(question, index) in questions" :key="index" class="question">
			<p>{{ index + 1 }}. {{ question.text }}</p>
			<div class="options">
				<label v-for="option in question.options" :key="option.value">
					<input type="radio" :value="option.value" v-model="answers[index]">
					{{ option.text }}
				</label>
			</div>
		</div>
		<button @click="calculateResult" :disabled="!isFormComplete">Xem kết quả</button>
		<div v-if="result" class="result" v-html="result"></div>
	</div>
</template>

<script>
export default {
	name: 'DiscAssessment',
	data() {
		return {
			questions: [
				{
					text: "Trong một nhóm, tôi thường:",
					options: [
						{ value: 'D', text: "Lãnh đạo và đưa ra quyết định" },
						{ value: 'I', text: "Giao tiếp và tạo không khí sôi nổi" },
						{ value: 'S', text: "Hỗ trợ và duy trì sự ổn định" },
						{ value: 'C', text: "Phân tích và đảm bảo chính xác" }
					]
				},
				{
					text: "Khi đối mặt với thách thức, tôi thường:",
					options: [
						{ value: 'D', text: "Đối mặt trực tiếp và giải quyết nhanh chóng" },
						{ value: 'I', text: "Tìm cách sáng tạo và lạc quan" },
						{ value: 'S', text: "Giữ bình tĩnh và tìm giải pháp ổn định" },
						{ value: 'C', text: "Phân tích kỹ lưỡng trước khi hành động" }
					]
				},
				{
					text: "Trong công việc, tôi ưu tiên:",
					options: [
						{ value: 'D', text: "Đạt được kết quả và mục tiêu" },
						{ value: 'I', text: "Tương tác và làm việc với người khác" },
						{ value: 'S', text: "Tạo môi trường làm việc hài hòa" },
						{ value: 'C', text: "Đảm bảo chất lượng và độ chính xác" }
					]
				},
				{
					text: "Tôi cảm thấy thoải mái nhất khi:",
					options: [
						{ value: 'D', text: "Được thách thức và cạnh tranh" },
						{ value: 'I', text: "Được giao tiếp và chia sẻ ý tưởng" },
						{ value: 'S', text: "Làm việc trong môi trường ổn định và dự đoán được" },
						{ value: 'C', text: "Được làm việc độc lập và tập trung" }
					]
				}
			],
			answers: [],
			result: null
		};
	},
	computed: {
		isFormComplete() {
			return this.answers.length === this.questions.length && this.answers.every(a => a);
		}
	},
	methods: {
		calculateResult() {
			let scores = { D: 0, I: 0, S: 0, C: 0 };
			this.answers.forEach(answer => scores[answer]++);

			const maxScore = Math.max(...Object.values(scores));
			const dominantTypes = Object.keys(scores).filter(key => scores[key] === maxScore);

			const typeDescriptions = {
				D: "Quyết đoán (Dominance): Bạn có xu hướng lãnh đạo, thích thách thức và đạt được kết quả.",
				I: "Ảnh hưởng (Influence): Bạn có khả năng giao tiếp tốt, thích tương tác và tạo ảnh hưởng đến người khác.",
				S: "Ổn định (Steadiness): Bạn đáng tin cậy, kiên nhẫn và tạo ra sự ổn định trong môi trường xung quanh.",
				C: "Cẩn trọng (Conscientiousness): Bạn chú trọng đến chất lượng, độ chính xác và phân tích kỹ lưỡng."
			};

			let resultText = "Dựa trên câu trả lời của bạn, kiểu tính cách DISC của bạn là:<br><br>";
			dominantTypes.forEach(type => {
				resultText += typeDescriptions[type] + "<br><br>";
			});

			resultText += "Lưu ý rằng đây chỉ là một đánh giá sơ bộ. Để có kết quả chính xác hơn, bạn nên tham khảo ý kiến của chuyên gia hoặc làm bài kiểm tra DISC đầy đủ.";

			this.result = resultText;
		}
	}
};
</script>

<style scoped>
.disc-assessment {
	font-family: Arial, sans-serif;
	max-width: 800px;
	margin: auto;
	padding: 20px;
	background-color: white;
	border-radius: 8px;
	box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

h2 {
	color: #333;
	text-align: center;
}

.question {
	margin-bottom: 20px;
	background-color: #f9f9f9;
	padding: 15px;
	border-radius: 5px;
}

.options {
	display: flex;
	flex-direction: column;
}

.options label {
	margin-bottom: 5px;
	cursor: pointer;
}

button {
	display: block;
	width: 200px;
	margin: 20px auto;
	padding: 10px;
	background-color: #3eaf7c;
	color: white;
	border: none;
	border-radius: 5px;
	cursor: pointer;
	font-size: 16px;
}

button:hover {
	background-color: #2d8f5e;
}

button:disabled {
	background-color: #cccccc;
	cursor: not-allowed;
}

.result {
	text-align: center;
	font-weight: bold;
	margin-top: 20px;
	padding: 20px;
	background-color: #e7f3fe;
	border-radius: 5px;
}
</style>
