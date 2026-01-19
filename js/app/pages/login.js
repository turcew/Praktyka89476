export const login = {
    data:function(){
        return {
            img:1,
            hs:0,
            parent:'',
            formData: {
                email: '',
                password: ''
            },
            error: '',
            loading: false
        }
    },
    mounted:function(){
        this.img = this.randomIntFromInterval(1,7);
        this.parent = this.$parent.$parent;
    },
    methods:{
        randomIntFromInterval:function(min, max) {
            return Math.floor(Math.random() * (max - min + 1) + min);
        },
        login:function(){
            var self = this;
            self.loading = true;
            self.error = '';

            // Валидация формы
            if (!self.formData.email || !self.formData.password) {
                self.error = 'Будь ласка, заповніть усі поля';
                self.loading = false;
                return;
            }

            var data = self.parent.toFormData(self.formData);

            axios.post(this.parent.url+"/site/login", data).then(function(response){
                self.loading = false;
                if(response.data.error){
                    self.error = response.data.error;
                }
                if(response.data.user){
                    self.parent.user = response.data.user;
                    self.parent.page('/campaigns');
                    window.localStorage.setItem("user", JSON.stringify(response.data.user));
                }
            }).catch(function(error){
                self.loading = false;
                console.log('errors: ', error);
                self.error = 'Помилка підключення до сервера';
            });
        }
    },
    template:`
    <div class="login-container">
        <div class="login-form">
            <h2 class="login-title">Вхід</h2>
            
            <div class="form-group">
                <label for="email">Електронна пошта</label>
                <div class="input-group">
                    <i class="fas fa-envelope"></i>
                    <input v-model="formData.email" type="email" class="form-control" id="email" placeholder="Введіть вашу пошту" required>
                </div>
            </div>
            
            <div class="form-group">
                <label for="password">Пароль</label>
                <div class="input-group">
                    <i class="fas fa-lock"></i>
                    <input v-model="formData.password" type="password" class="form-control" id="password" placeholder="Введіть ваш пароль" required>
                </div>
            </div>
            
            <div v-if="error" class="error-message">{{ error }}</div>
            
            <button @click="login" class="btn-login" :disabled="loading">
                <span v-if="loading">Завантаження...</span>
                <span v-else>Вхід</span>
            </button>
            
            <div class="forgot-password">
                <a href="#">Забули пароль?</a>
            </div>
        </div>
    </div>
`};