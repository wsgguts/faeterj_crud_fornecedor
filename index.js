import express from 'express';
import fornecedorRouters from './src/routes/fornecedor.routes.js';

const app = express();

app.use(express.json());
app.use(fornecedorRouters);

app.listen(3000, () => {
    console.log('API iniciada com sucesso. Aguardando requisições na porta 3000.');  
});
