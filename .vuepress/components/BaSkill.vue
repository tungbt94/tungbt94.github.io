<template>
	<div class="assessment">
		<h1>Tự Đánh Giá Kỹ Năng Business Analytics</h1>
		<p>Hãy tự đánh giá mức độ thành thạo của bạn cho mỗi kỹ năng dưới đây:</p>

		<div v-for="(skillGroup, groupIndex) in skills" :key="groupIndex" class="skill-group">
			<h2>{{ skillGroup.title }}</h2>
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
			<!-- Hiển thị chi tiết điểm từng nhóm kỹ năng (nếu cần) -->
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
				// Thêm các nhóm kỹ năng khác nếu cần
			],
			showResults: false,
			totalScore: 0,
			maxScore: 0,
		};
	},
	methods: {
		calculateScore() {
			this.totalScore = 0;
			this.maxScore = this.skills.reduce((total, group) => total + group.skills.length * 4, 0); // Mỗi kỹ năng có điểm tối đa là 5 (5 - 1 = 4)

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