<template>
	<div class="mbti-test">
		<h2>Bài Test MBTI</h2>
		<div v-if="currentQuestionIndex < questions.length">
			<progress :value="currentQuestionIndex" :max="questions.length"></progress>
			<p>Câu hỏi {{ currentQuestionIndex + 1 }} / {{ questions.length }}</p>
			<p class="question-text">{{ questions[currentQuestionIndex].text }}</p>
			<div class="likert-scale">
				<button v-for="(option, index) in likertOptions" :key="index" @click="answer(index)">
					{{ option }}
				</button>
			</div>
		</div>
		<div v-else class="results">
			<h2>Kết quả của bạn: {{ result }}</h2>
			<p>{{ resultDescription }}</p>
			<div class="score-breakdown">
				<div v-for="(score, type) in scores" :key="type">
					{{ type }}: {{ score }}
				</div>
			</div>
		</div>
	</div>
</template>

<script>
export default {
	data() {
		return {
			questions: [
				{ text: "Bạn cảm thấy thoải mái khi ở trong một nhóm đông người.", type: "E" },
				{ text: "Bạn thích làm việc một mình hơn là làm việc trong nhóm.", type: "I" },
				{ text: "Bạn thường chủ động bắt chuyện với người lạ.", type: "E" },
				{ text: "Bạn cần thời gian một mình để nạp năng lượng sau khi tham gia các hoạt động xã hội.", type: "I" },
				{ text: "Bạn thích tập trung vào các sự kiện và chi tiết cụ thể hơn là các khái niệm trừu tượng.", type: "S" },
				{ text: "Bạn thường xuyên có những ý tưởng mới và sáng tạo.", type: "N" },
				{ text: "Bạn thích học hỏi thông qua trải nghiệm thực tế hơn là lý thuyết.", type: "S" },
				{ text: "Bạn thường nhìn thấy bức tranh tổng thể trước khi xem xét các chi tiết.", type: "N" },
				{ text: "Bạn đưa ra quyết định dựa trên logic và phân tích hơn là cảm xúc.", type: "T" },
				{ text: "Bạn thường đặt mình vào vị trí của người khác khi đưa ra quyết định.", type: "F" },
				{ text: "Bạn thích giải quyết vấn đề bằng cách phân tích dữ liệu và sự kiện.", type: "T" },
				{ text: "Bạn thường dựa vào trực giác và cảm nhận cá nhân khi đưa ra quyết định.", type: "F" },
				{ text: "Bạn thích lập kế hoạch chi tiết trước khi bắt đầu một dự án.", type: "J" },
				{ text: "Bạn thích giữ các tùy chọn mở và linh hoạt trong kế hoạch của mình.", type: "P" },
				{ text: "Bạn thường hoàn thành công việc trước thời hạn.", type: "J" },
				{ text: "Bạn thích làm việc theo cảm hứng hơn là theo lịch trình cố định.", type: "P" },
			],
			currentQuestionIndex: 0,
			scores: { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 },
			likertOptions: ["Hoàn toàn không đồng ý", "Không đồng ý", "Trung lập", "Đồng ý", "Hoàn toàn đồng ý"],
		};
	},
	methods: {
		answer(score) {
			const question = this.questions[this.currentQuestionIndex];
			this.scores[question.type] += score;
			this.currentQuestionIndex++;
		},
	},
	computed: {
		result() {
			const types = [
				this.scores.E > this.scores.I ? "E" : "I",
				this.scores.S > this.scores.N ? "S" : "N",
				this.scores.T > this.scores.F ? "T" : "F",
				this.scores.J > this.scores.P ? "J" : "P",
			];
			return types.join("");
		},
		resultDescription() {
			const descriptions = {
				E: "Hướng ngoại",
				I: "Hướng nội",
				S: "Cảm giác",
				N: "Trực giác",
				T: "Tư duy",
				F: "Cảm xúc",
				J: "Phán đoán",
				P: "Nhận thức"
			};
			return this.result.split('').map(type => descriptions[type]).join(", ");
		}
	},
};
</script>

<style scoped>
.mbti-test {
	max-width: 800px;
	margin: 0 auto;
	padding: 20px;
	text-align: center;
}

.question-text {
	font-size: 1.2em;
	margin: 20px 0;
}

.likert-scale {
	display: flex;
	flex-wrap: wrap;
	justify-content: center;
	gap: 10px;
	margin-top: 20px;
}

.likert-scale button {
	padding: 10px 15px;
	font-size: 14px;
	background-color: #3eaf7c;
	color: white;
	border: none;
	border-radius: 5px;
	cursor: pointer;
}

.likert-scale button:hover {
	background-color: #2d8f5e;
}

progress {
	width: 100%;
	height: 20px;
}

.score-breakdown {
	display: flex;
	flex-wrap: wrap;
	justify-content: center;
	gap: 15px;
	margin-top: 20px;
}

.results {
	padding: 20px;
	background-color: #e7f3fe;
	border-radius: 5px;
}
</style>
