package com.urbanfit.urbanfit.rest.dtos;

public class ProductoImagenDto {

    private Long id;
    private Long productoId;
    private String path;
    private String type;
    private byte[] image;

    public ProductoImagenDto() {}

    public ProductoImagenDto(Long id, Long productoId, String path, String type, byte[] image) {
        this.id = id;
        this.productoId = productoId;
        this.path = path;
        this.type = type;
        this.image = image;
    }

    public ProductoImagenDto(Long id2, String path2, String type2, byte[] image2) {
        this.id = id2;
        this.path = path2;
        this.type = type2;
        this.image = image2;
    }

    public Long getProductoId() {
        return productoId;
    }

    public void setProductoId(Long productoId) {
        this.productoId = productoId;
    }

    public String getPath() {
        return path;
    }

    public void setPath(String path) {
        this.path = path;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public byte[] getImage() {
        return image;
    }

    public void setImage(byte[] image) {
        this.image = image;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    
}
