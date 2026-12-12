<template>
    <nav class="navbar navbar-expand-lg navbar-dark shadow-sm" style="background-color: #6a1b9a;">
        <div class="container-fluid">
            <RouterLink class="navbar-brand fw-bold" to="/">Tienda WEB</RouterLink>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div class="navbar-nav">
               <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="navbar-item margin">
                        <RouterLink class="nav-link item" to="/clientes">Clientes</RouterLink>
                    </li>
                    <li class="navbar-item margin">
                        <RouterLink class="nav-link item" to="/productos">Productos</RouterLink>
                    </li>
                    <li class="navbar-item margin">
                        <RouterLink class="nav-link item" to="/ventas">Ventas</RouterLink>
                    </li>
                    <li class="navbar-item margin">
                        <RouterLink class="nav-link item" to="/categorias">Categorías de ropa</RouterLink>
                    </li>
                    <li class="navbar-item margin">
                        <RouterLink class="nav-link item" to="/detalles">Detalle de ventas</RouterLink>
                    </li>
                    <li class="navbar-item margin">
                        <RouterLink class="nav-link item" to="/talla">Tallas</RouterLink>
                    </li>
                    <li class="navbar-item margin">
                        <RouterLink class="nav-link item" to="/color">Colores</RouterLink>
                    </li>
               </ul>
            </div>
            </div>
        </div>
    </nav>
</template>