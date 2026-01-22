<template>
	<div class="enneagram-test">
		<h2>Kiểm tra Tính cách Enneagram</h2>
		<div v-if="!showResult">
			<div v-for="(question, index) in questions" :key="index" class="question">
				<p>{{ index + 1 }}. {{ question.text }}</p>
				<div class="options">
					<label v-for="option in options" :key="option.value">
						<input type="radio" :value="option.value" v-model="answers[index]" />
						{{ option.label }}
					</label>
				</div>
			</div>
			<button @click="calculateResult" :disabled="!isFormComplete">
				Xem kết quả
			</button>
		</div>
		<div v-else class="result">
			<h2>Kết quả của bạn</h2>
			<p>
				Loại Enneagram của bạn là: <strong>{{ result.type }}</strong>
			</p>
			<p>{{ result.description }}</p>
			<button @click="resetTest">Làm lại bài kiểm tra</button>
		</div>
	</div>
</template>

<script>
export default {
	name: "EnneagramTest",
	data() {
		return {
			questions: [
				{
					text: "Tôi thường cố gắng hoàn hảo trong mọi việc tôi làm.",
					type: 1,
				},
				{
					text: "Tôi thường giúp đỡ người khác mà không mong đợi sự đáp lại.",
					type: 2,
				},
				{ text: "Tôi thích được công nhận và ngưỡng mộ.", type: 3 },
				{
					text: "Tôi thường cảm thấy khác biệt so với những người xung quanh.",
					type: 4,
				},
				{
					text: "Tôi thích tìm hiểu và phân tích mọi thứ một cách sâu sắc.",
					type: 5,
				},
				{
					text: "Tôi thường lo lắng về những tình huống xấu có thể xảy ra.",
					type: 6,
				},
				{ text: "Tôi luôn tìm kiếm những trải nghiệm mới và thú vị.", type: 7 },
				{ text: "Tôi thích được kiểm soát và có quyền lực.", type: 8 },
				{
					text: "Tôi thường tránh xung đột và cố gắng duy trì hòa bình.",
					type: 9,
				},
			],
			options: [
				{ value: 1, label: "Rất giống tôi" },
				{ value: 2, label: "Hơi giống tôi" },
				{ value: 3, label: "Không giống tôi lắm" },
				{ value: 4, label: "Hoàn toàn không giống tôi" },
			],
			answers: [],
			result: null,
			showResult: false,
		};
	},
	computed: {
		isFormComplete() {
			return this.answers.length === this.questions.length && this.answers.every(a => a);
		},
	},
	methods: {
		calculateResult() {
			const scores = Array(9).fill(0);
			this.answers.forEach((answer, index) => {
				const questionType = this.questions[index].type;
				scores[questionType - 1] += 5 - answer;
			});

			const maxScore = Math.max(...scores);
			const dominantType = scores.indexOf(maxScore) + 1;

			const typeDescriptions = {
				1: "Người Hoàn Hảo: Bạn có xu hướng cầu toàn và đạo đức.",
				2: "Người Trợ Giúp: Bạn thích chăm sóc và giúp đỡ người khác.",
				3: "Người Thành Đạt: Bạn hướng đến thành công và được công nhận.",
				4: "Người Cá Nhân: Bạn có tính nghệ sĩ và thích sự độc đáo.",
				5: "Người Quan Sát: Bạn thích tìm hiểu và phân tích mọi thứ.",
				6: "Người Trung Thành: Bạn coi trọng sự an toàn và lòng trung thành.",
				7: "Người Vui Vẻ: Bạn thích trải nghiệm và luôn lạc quan.",
				8: "Người Thủ Lĩnh: Bạn mạnh mẽ và thích kiểm soát.",
				9: "Người Hòa Bình: Bạn coi trọng sự hài hòa và tránh xung đột.",
			};

			this.result = {
				type: dominantType,
				description: typeDescriptions[dominantType],
			};
			this.showResult = true;
		},
		resetTest() {
			this.answers = [];
			this.result = null;
			this.showResult = false;
		},
	},
};
</script>

<style scoped>
.enneagram-test {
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
	margin-top: 20px;
	padding: 20px;
	background-color: #e7f3fe;
	border-radius: 5px;
}
</style>
