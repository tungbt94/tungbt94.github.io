<template>
	<div class="assessment">
		<h2>Tự Đánh Giá Kỹ Năng Business Analytics</h2>
		<p>Hãy tự đánh giá mức độ thành thạo của bạn cho mỗi kỹ năng dưới đây:</p>

		<div v-for="(skillGroup, groupIndex) in skills" :key="groupIndex" class="skill-group">
			<h3>{{ skillGroup.title }}</h3>
			<div v-for="(skill, skillIndex) in skillGroup.skills" :key="skillIndex" class="skill-item">
				<label :for="skill.id">{{ skill.name }}</label>
				<select :id="skill.id" v-model.number="skill.score">
					<option value="1">Rất yếu</option>
					<option value="2">Yếu</option>
					<option value="3">Trung bình</option>
					<option value="4">Khá</option>
					<option value="5">Rất tốt</option>
				</select>
			</div>
		</div>

		<button @click="calculateScore">Xem Kết Quả</button>

		<div v-if="showResults" class="results">
			<h2>Kết Quả Đánh Giá</h2>
			<p>Tổng điểm: {{ totalScore }} / {{ maxScore }}</p>
		</div>
	</div>
</template>

<script>
export default {
	data() {
		return {
			skills: [
				{
					title: "Kiến Thức & Kỹ Năng Cơ Bản",
					skills: [
						{ id: 'skill1', name: 'Kiến thức cơ bản (khái niệm, mô hình,...)', score: 1 },
						{ id: 'skill2', name: 'Các thuật ngữ cơ bản (Actor, Domain, CRUD,...)', score: 1 },
						{ id: 'skill3', name: 'Kỹ năng cơ bản (problem-solving, communication,...)', score: 1 },
						{ id: 'skill4', name: 'Lập kế hoạch và quản lý yêu cầu (backlog, prioritization,...)', score: 1 },
						{ id: 'skill5', name: 'Kỹ thuật phân tích (document, interface, data,...)', score: 1 },
						{ id: 'skill6', name: 'Chuẩn bị và khai thác yêu cầu', score: 1 },
						{ id: 'skill7', name: 'Xác nhận và trao đổi yêu cầu', score: 1 },
						{ id: 'skill8', name: 'Research và phân loại thông tin', score: 1 },
						{ id: 'skill9', name: 'User story', score: 1 },
						{ id: 'skill10', name: 'Wireframe', score: 1 },
					],
				},
				{
					title: "Kỹ Năng Thực Chiến",
					skills: [
						{ id: 'skill11', name: 'Usecase và cách viết', score: 1 },
						{ id: 'skill12', name: 'Activity diagram', score: 1 },
						{ id: 'skill13', name: 'Flow chart', score: 1 },
						{ id: 'skill14', name: 'BPMN', score: 1 },
						{ id: 'skill15', name: 'WBS', score: 1 },
						{ id: 'skill16', name: 'BRD và SRS', score: 1 },
						{ id: 'skill17', name: 'Cách quản lý requirement', score: 1 },
					],
				},
			],
			showResults: false,
			totalScore: 0,
			maxScore: 0,
		};
	},
	methods: {
		calculateScore() {
			this.totalScore = 0;
			this.maxScore = this.skills.reduce((total, group) => total + group.skills.length * 5, 0);

			this.skills.forEach(group => {
				group.skills.forEach(skill => {
					this.totalScore += skill.score;
				});
			});

			this.showResults = true;
		},
	},
};
</script>

<style scoped>
.assessment {
	font-family: Arial, sans-serif;
	max-width: 800px;
	margin: auto;
	padding: 20px;
}

.skill-group {
	margin-bottom: 30px;
	background-color: #f9f9f9;
	padding: 15px;
	border-radius: 5px;
}

.skill-group h3 {
	margin-top: 0;
	color: #333;
}

.skill-item {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 10px;
	padding: 10px;
	background-color: white;
	border-radius: 5px;
}

.skill-item label {
	flex: 1;
}

.skill-item select {
	padding: 5px;
	border-radius: 3px;
	border: 1px solid #ccc;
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

.results {
	text-align: center;
	margin-top: 20px;
	padding: 20px;
	background-color: #e7f3fe;
	border-radius: 5px;
}
</style>
